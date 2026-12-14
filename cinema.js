const cinema=db.cinema
const cinemaKeys=cinema.pages.flatMap(page=>page[2])
const isCinema=()=>db.tabs[tab][0]==='film'
let cinePage=0
const restoredSettings = s => {
  // Only the new fields can be missing in previously saved projects.
  for (const key of [...cinemaKeys,'strength']) if (!(key in s)) s[key]=db.defaults[key]
  return s
}
const activeKeys = s => cinemaKeys.filter(k=>s[k])
function gradeFilters(){
  const defs=db.groups.lut[2].slice(1).map((item,i)=>{
    const curves=item[4]
    return cinema.strengths.map(([, ,amount],j)=>{
      const channels=['R','G','B'].map((c,n)=>{
        const values=curves[n].map((v,index)=>v*amount+index/(curves[n].length-1)*(1-amount))
        return `<feFunc${c} type="table" tableValues="${values.join(' ')}"/>`
      })
      return `<filter id="grade-${i+1}-${j}" color-interpolation-filters="sRGB">
        <feColorMatrix type="saturate" values="${1+(curves[3]-1)*amount}"/>
        <feComponentTransfer>${channels.join('')}</feComponentTransfer>
      </filter>`
    }).join('')
  }).join('')
  document.body.insertAdjacentHTML('beforeend',`<svg aria-hidden="true" style="position:absolute;pointer-events:none" width="0" height="0"><defs>${defs}
    <filter id="red-bloom" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 1 1 0 -1.9  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/><feGaussianBlur stdDeviation="5"/></filter>
    </defs></svg>`)
}
gradeFilters()
function postLayers(s,src){
  if(!s) return ''
  let out=''
  if(s.finish)out+=`<img alt="" class="finish-${option(s,'finish')[4]}" src="assets/${src}.webp">`
  if(s.texture>1)out+=`<div class="noise grain${s.texture}"></div>`
  return out
}
function cinemaChoices(){
  const page=cinema.pages[cinePage]
  const s=current().settings
  const nav=cinema.pages.map(([symbol,title,keys],i)=>{
    const amount=keys.filter(k=>s[k]).length
    return button('cine:'+i,symbol,title+(amount?'<b>'+amount+'</b>':''),cinePage===i?'on':'')
  }).join('')
  const sound=page[2].some(k=>cinema.audio.includes(k))
  return `<div class="cineTabs">${nav}</div><div class="cineHelp">
    <p>${cinema.tips[cinePage]}</p>
    ${sound?audioButton('mix','함께 듣기'):''}</div>
    ${page[2].map(key=>'<section>'+cinemaGroup(key)+'</section>').join('')}
    ${activeKeys(s).length?button('clearFilm','rotate-ccw','시네마틱 설정만 초기화','outline clear'):''}`
}
function cinemaGroup(key){
  const s=current().settings
  const [title,,items]=db.groups[key]
  const audio=cinema.audio.includes(key)
  const cards=items.slice(1).map(([name,desc,,,art],idx)=>{
    const i=idx+1
    let visual
    if(['optics','cineLight'].includes(key))visual=picture(art)
    else if(['lut','texture','finish'].includes(key))visual=picture('optic-0',{...db.defaults,[key]:i,strength:s.strength})
    else if(audio)visual='<div class="audioWave">'+waveform(art)+'</div>'
    else if(key==='shutter')visual=`<div class="sample"><div class="shutter" style="width:${parseInt(name)/5+8}%"></div></div>`
    else visual=sample(key,i,art)
    return `<div class="cineItem"><button class="card" data-act="film:${key}:${i}" aria-pressed="${s[key]===i}">
      ${visual}<div class="cardtext"><strong>${name}</strong><span>${desc}</span></div>
      <div class="tick">${icon('check',14)}</div></button>
      ${audio?audioButton(art,name+' 미리듣기'):''}</div>`
  }).join('')
  const strength=key==='lut'&&s.lut?`<div class="strength row"><span>룩 강도</span><div class="toggle">${cinema.strengths.map(([name],i)=>button('strength:'+i,'',name,s.strength===i?'on':'')).join('')}</div></div>`:''
  return `<div class="row groupTitle"><h2>${title}</h2>${button('info:'+key,'info','','small',title+' 설명')}<div class="spacer"></div>
    ${s[key]?button('film:'+key+':0','x','해제','mini'):''}</div>
    <div class="grid cinematic">${cards}</div>${strength}`
}
function updateCinema(key,index,trigger){
  const cut=current(), s=cut.settings
  s[key]=key!=='strength'&&s[key]===index?0:index
  if(['optics','cineLight'].includes(key)){
    const other=key==='optics'?'cineLight':'optics'
    cut.ref=s[key]?key:s[other]?other:'shot'
  }
  choices();preview();save()
  const next=document.querySelector('[data-act="'+trigger.dataset.act+'"]')
  if(next) next.focus({preventScroll:true})
}

// Each preview is a local five-second illustration. No audio is sent with a prompt.
let players=[]
function audioButton(id,label){
  const mix=id==='mix'
  return `<button class="${mix?'listenAll':'listen'}" data-act="listen:${id}" aria-label="${label}" aria-pressed="false" title="${label}">${icon('play',16)}${mix?'<span>함께 듣기</span>':''}</button>`
}
function stopPreview(){
  players.forEach(player=>{player.onended=null;player.pause()})
  players=[]
  const btn=document.querySelector('button[data-act^="listen:"][aria-pressed=true]')
  if(btn) {
    btn.setAttribute('aria-pressed','false')
    btn.innerHTML=icon('play',16)+(btn.classList.contains('listenAll')?'<span>함께 듣기</span>':'')
  }
}
async function listen(id,btn){
  const playing=btn.getAttribute('aria-pressed')==='true'
  stopPreview()
  if(playing)return
  const s=current().settings
  const clips=id==='mix'?cinema.audio.filter(k=>s[k]).map(k=>option(s,k)[4]):[id]
  if(!clips.length)return notify('먼저 음악, 환경음, 효과음 중 하나를 선택해 주세요.')
  btn.setAttribute('aria-pressed','true')
  btn.innerHTML=icon('pause',16)+(id==='mix'?'<span>정지</span>':'')
  const group=players=clips.map(clip=>{
    const audio=new Audio('assets/'+clip+'.mp3')
    audio.volume=.8/clips.length
    audio.onended=()=>{if(players===group && group.every(p=>p.ended))stopPreview()}
    return audio
  })
  try { await Promise.all(group.map(p=>p.play())) }
  catch {
    if(group!==players)return
    stopPreview()
    notify('소리 예시를 재생할 수 없어요. 다시 시도해 주세요.')
  }
}
window.addEventListener('pagehide',stopPreview)
function waveform(art){
  return '<div class="waves">'+db.waveforms[art].map(h=>'<b style="height:'+h+'%"></b>').join('')+'</div>'
}
