const cinema=db.cinema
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
function cinemaGroup(key){
  const s=current().settings
  const [title,,items]=db.groups[key]
  const cards=items.slice(1).map(([name,desc,,,art],idx)=>{
    if(key==='optics'&&items[idx+1][5])return ''
    const i=idx+1
    let visual
    if(['optics','cineLight'].includes(key))visual=picture(art)
    else if(['lut','texture','finish'].includes(key))visual=picture('optic-0',{...db.defaults,[key]:i,strength:s.strength})
    else if(key==='shutter')visual=`<div class="sample"><div class="shutter" style="width:${parseInt(name)/5+8}%"></div></div>`
    else visual=sample(key,i,art)
    return `<div class="cineItem"><button class="card" data-act="film:${key}:${i}" aria-pressed="${s[key]===i}">
      ${visual}<div class="cardtext"><strong>${name}</strong><span>${desc}</span></div>
      <div class="tick">${icon('check',14)}</div></button></div>`
  }).join('')
  const strength=key==='lut'&&s.lut?`<div class="strength row"><span>룩 강도</span><div class="toggle">${cinema.strengths.map(([name],i)=>button('strength:'+i,'',name,s.strength===i?'on':'')).join('')}</div></div>`:''
  return `<div class="row groupTitle"><span class="cineBadge">${icon("film",14)}시네마틱</span><h2>${title}</h2>${button('info:'+key,'info','','small',title+' 설명')}<div class="spacer"></div>
    ${s[key]?button('film:'+key+':0','x','해제','mini'):''}</div>
    <div class="grid cinematic">${cards}</div>${strength}${key==='optics'?modelList(s,items):''}`
}
function updateCinema(key,index,trigger){
  const cut=current(), s=cut.settings
  s[key]=key!=='strength'&&s[key]===index?0:index
  if(key==='cameraPath' && s[key]===1){
    s.noZoom=0
    if(fixedLens(s)){
      s.optics=0
      if(cut.ref==='optics')cut.ref=s.lens?'lens':db.startRef
      notify('돌리 줌에 맞춰 단렌즈 선택을 해제했어요.')
    }
  }
  if(['optics','cineLight'].includes(key)){
    const other=key==='optics'?'cineLight':'optics'
    cut.ref=s[key]?key:s[other]?other:db.startRef
  }
  if(key==='optics'){
    if(!s.optics&&s.lens)cut.ref='lens'
    matchModel(cut)
  }
  choices();preview();save()
  const next=document.querySelector('[data-act="'+trigger.dataset.act+'"]')
  if(next) next.focus({preventScroll:true})
}
