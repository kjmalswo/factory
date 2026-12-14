const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const storageKey = 'framekit-v1'
const references = ['shot','angle','style','composition','lens','depth','optics','cineLight']
const freshCut = (settings=db.defaults,ref=db.startRef) => ({name:'',settings:{...settings},text:{},links:[],ref})
const initial = (config=db) => ({mode:config.mode,name:'새 프로젝트',cuts:[freshCut(config.defaults,config.startRef)],index:0,library:[],presets:[],english:false})
function parseProject(raw) {
  const data = typeof raw==='string'?JSON.parse(raw):raw
  data.mode??='video'
  if(!['video','image'].includes(data.mode))throw Error()
  const config=configFor(data.mode)
  if(typeof data.name!=='string' || !Array.isArray(data.cuts) || !data.cuts.length ||
     !Number.isInteger(data.index) || !data.cuts[data.index] ||
     !data.cuts.every(c=> typeof c.name==='string' && settingsOK(c.settings,config) &&
       references.includes(c.ref) && /^(shot|style|angle|optic|keylight|art)-/.test(config.groups[c.ref][2][c.settings[c.ref]]?.[4]) && c.text && config.fields.every(([k])=> typeof (c.text[k]??'')==='string')) ||
     !Array.isArray(data.presets) || !data.presets.every(p=> typeof p[0]==='string' && settingsOK(p[1],config))) throw Error()
  validateLibrary(data)
  return data
}
let state = initial(),tab=0,timer
const current = () => state.cuts[state.index]
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon = (name,size=18) => `<svg width="${size}" height="${size}" aria-hidden="true"><use href="assets/icons.svg#${name}"></use></svg>`
function button(action, symbol, label, cls='', title='') {
  return `<button type="button" data-act="${action}" class="${cls}" ${title?`title="${esc(title)}" aria-label="${esc(title)}"`:''}>${symbol?icon(symbol):''}${label}</button>`
}
function notify(msg) {
  clearTimeout(timer)
  $('#notice').textContent=msg
  $('#notice').classList.add('show')
  timer=setTimeout(()=>$('#notice').classList.remove('show'),2400)
}
function save() {
  projects[db.mode]=state
  projects.video.library=projects.image.library=state.library
  persist()
}
function bar() {
  $('#bar').innerHTML=`<div class="brand"><img src="assets/mark.svg" alt="">Framekit</div>
    ${modes()}<i></i><button class="project" data-act="project"><span>${esc(state.name)}</span>${icon('pencil',15)}</button>
    <div class="spacer"></div><span id="saved" title="현재 브라우저에 저장"></span><i></i>
    ${button('guide','circle-help','<span>사용 가이드</span>','plain','사용 가이드')}
    ${button('library','folder-open','<span>자료 보관함</span>','plain','자료 보관함')}
    ${button('presets','bookmark','<span>프리셋</span>','outline','프리셋')}`
}
function cutBar() {
  $('#cuts').innerHTML=`<div id="strip">${state.cuts.map((c,i)=>`<div class="cut ${i===state.index?'active':''}">
    ${button('select:'+i,isImage()?'image':'clapperboard','<span>'+esc(cutTitle(c,i))+'</span>')}
    ${button('edit:'+i,'ellipsis','','small',db.unit+' 관리')}</div>`).join('')}
    ${button('add','plus',db.unit+' 추가','plain')}</div>
    <div class="spacer"></div>
    ${button('duplicate','copy','<span>'+db.unit+' 복제</span>','plain',db.unit+' 복제')}<i></i>
    ${isImage()?button('toVideo','video','<span>영상으로 이어가기</span>','plain toVideo','영상으로 이어가기'):''}
    ${button('export','download','<span>전체 내보내기</span>','plain','전체 내보내기')}`
  const active = $('#strip .active')
  $('#strip').scrollLeft = Math.max(0,active.offsetLeft - $('#strip').clientWidth/2)
}
function drawTabs() {
  $('#tabs').innerHTML=db.tabs.map(([sym,title],i)=>button('tab:'+i,sym,title,tab===i?'selected':'')).join('')+
    '<div class="spacer"></div>'+button('reset','rotate-ccw','<span>초기화</span>','plain',db.settingsLabel+' 설정 초기화')
}
function colorEffect(s) {
  const light=s.cineLight?0:s.light
  const color=s.lut?0:s.color
  const filters=[db.groups.light[2][light][4],...(s.lut?['url(#grade-'+s.lut+'-'+s.strength+')']:[option(s,'contrast')[4],option(s,'color')[4]])].filter(v=>v!=='none').join(' ')
  const tint=color===2?'#187be84a':color===4?'#00899533':'transparent'
  const glow=['none','linear-gradient(145deg,#fff4d938,transparent)','radial-gradient(circle at 79% 15%,#ffe398ce,transparent 51%)','linear-gradient(94deg,#0f0c23b3,transparent 65%,#ffda9944)'][light]
  return `--filter:${filters||'none'};--tint:${tint};--glow:${glow};`
}
function picture(src,settings,guide='') {
  return `<div class="picture" style="${settings?colorEffect(settings):''}"><img alt="" src="assets/${src}.webp">${postLayers(settings,src)}<div class="guide ${guide}"></div></div>`
}
function sample(key,i,art){
  if(references.includes(key) && /^(shot|style|angle|optic|art)-/.test(art)) return picture(art,null,key==='composition'?'comp'+i:'')
  if(['color','light','contrast'].includes(key)) return picture('shot-1',{...db.defaults,[key]:i})
  if(key==='ratio') {
    const [a,b]=db.groups.ratio[2][i][0].split(':').map(Number)
    return `<div class="sample"><div class="ratio" style="width:${Math.min(52,33*a/b)}px;aspect-ratio:${a}/${b}"></div></div>`
  }
  if(key==='size'||key==='resolution')return `<div class="sample"><div class="pixels" style="background-size:${[12,8,5,3][i]}px ${[12,8,5,3][i]}px"></div></div>`
  if(key==='fps')return `<div class="sample"><div class="track"><div style="animation-timing-function:steps(${parseInt(db.groups.fps[2][i][0])})"></div></div></div>`
  return '<div class="sample">'+icon(art,24)+'</div>'
}
function group(key) {
  const s=current().settings
  if(key==='lens')return focalGroup(s)
  const [label,,items]=db.groups[key]
  const override=Object.keys(cinema.overrides).find(k=>s[k]&&cinema.overrides[k].includes(key))
  const heading=`<div class="row groupTitle"><h2>${label}</h2>${button('info:'+key,'info','','small',label+' 설명')}
    ${override?'<span class="overridden">시네마틱 · '+option(s,override)[0]+' 적용 중</span>':''}
    ${key==='motion'?'<div class="spacer"></div>'+button('motion','circle-play','무빙 예시','mini'):''}</div>`
  if(key==='duration') return heading+`<div class="duration">${items.map(n=>button('seconds:'+n,'',n+'초',s.duration===n?'picked':'')).join('')}
      <label><input type="number" id="seconds" aria-label="직접 입력 (초)" value="${s.duration}" min="1" max="120">초</label></div>`
  return heading+`<div class="grid ${key}">${items.map(([name,desc,,,art],i)=>`
    <button class="card" data-act="choose:${key}:${i}" aria-pressed="${!override&&s[key]===i}">
      ${sample(key,i,art)}
      <div class="cardtext"><strong>${name}</strong><span>${key==='size'?imageSize(s,i):desc}</span></div>
      <div class="tick">${icon('check',14)}</div>
    </button>`).join('')}</div>`+
    (key==='motion'&&!override&&s.motion!==0?`<p class="note">${option(s,key)[2]}</p>`:'')
}
function choices(){
  const [symbol,,keys]=db.tabs[tab]
  const s=current().settings
  $('#choices').innerHTML=symbol===soundTab?soundPanel(s):
    quickChecks(symbol,s)+keys.map(key=>'<section>'+(cinema.keys.includes(key)?cinemaGroup(key):group(key))+'</section>').join('')+
    (symbol==='crop'?'<p class="note">픽셀 크기는 목표값입니다. 생성 도구에서 지원하는 크기도 확인하세요.</p>':symbol==='settings-2'?'<p class="note">영상 생성 도구마다 지원하는 규격과 길이가 다릅니다. 생성 전 도구의 설정도 확인하세요.</p>':'')
}
function still(large=false,ungraded=false) {
  const {settings:s,ref}=current()
  const src=option(s,ref)[4]
  const [a,b]=option(s,'ratio')[0].split(':').map(Number)
  const meta=isImage()?[option(s,'ratio')[0],imageSize(s)]:[option(s,'ratio')[0],option(s,'resolution')[0],option(s,'fps')[0]]
  return `<div class="monitor ${large?'large':''}" style="--aspect:${a/b}">
    <div class="still">${ref==='lens'?fieldPreview(s,!ungraded):picture(src,ungraded?{...s,lut:0,color:0,contrast:0,texture:0,finish:0}:s,ref==='composition'?'comp'+s.composition:'')}</div>
    ${ref==='lens'?'<span class="fieldTag">'+focalMM(s)+'mm · 화각 예시</span>':''}
    <div class="hud"><span>${meta.join('<b></b>')}</span><span>${isImage()?icon('image',15):icon('clock-3',14)+s.duration+'초'}</span></div></div>`
}
function preview(ungraded=false) {
  const s=current().settings
  const compare=s.lut||s.texture||s.finish
  $('#preview').innerHTML=`<div class="row heading">${icon('scan',20)}<h2>장면 미리보기</h2>
    ${button('info:preview','info','','small','예시 이미지 안내')}<div class="spacer"></div>
    ${compare?button('compare','',ungraded?'보정 후 보기':'보정 전 보기','compare '+(ungraded?'on':'')):''}
    ${button('expand','maximize-2','','small','예시 확대')}</div>${still(false,ungraded)}`
}
function fields(){
  $('#fields').innerHTML=`<div class="row heading">${icon('pencil',18)}<h2>${isImage()?'이미지 설명':'장면 설명'}</h2><div class="spacer"></div>
      ${button('example','wand-sparkles','예시 채우기','mini')}</div>
    <div id="attached">${recordChips()}</div>
    ${db.fields.map(([key,label,sym,placeholder])=>`<div class="sceneField">
       <div class="row"><label for="text-${key}"><span>${icon(sym,16)}${label}</span></label><div class="spacer"></div>
       ${button('mention:'+key,'','@ 자료 삽입','mini')}</div>
       <div class="mentionWrap"><textarea aria-autocomplete="list" id="text-${key}" rows="2" data-key="${key}" placeholder="${placeholder}">${esc(current().text[key]||'')}</textarea></div></div>`).join('')}
       ${button('empty','trash-2','설명 비우기','plain clear')}`
}
function render() {
  document.body.classList.toggle('imageMode',isImage())
  $('#cuts').setAttribute('aria-label',db.unit+' 관리')
  bar();cutBar();drawTabs();choices();preview();fields()
  $('#action').innerHTML=button('switch','',
    '<span class="next">'+icon('scan')+'미리보기 · 설명</span><span class="back">'+icon('camera')+'촬영 설정</span>','outline switch')+button('generate','sparkles',isImage()?'이미지 프롬프트 만들기':'영상 프롬프트 만들기','primary')
  save()
}
function openModal(title,content,wide=false) {
  dialog.className=wide?'wide':''
  dialog.innerHTML=`<div class="row modalHead"><h2 id="dialogTitle">${esc(title)}</h2><div class="spacer"></div>${button('close','x','','small','닫기')}</div>
    <div class="modalBody">${content}</div>`
  if(!dialog.open) dialog.showModal()
  dialog.scrollTop=0
}
function confirmAction(title,message,act,ok='확인') {
  openModal(title,`<p>${message}</p><div class="row buttons">${button('close','','취소','outline')}${button(act,'',ok,'primary')}</div>`)
}
function editName(title,value,act,extra='') {
  openModal(title,`<form id="nameForm"><input maxlength="60" id="name" aria-label="${title}" placeholder="이름 입력" value="${esc(value)}">
    <div class="row buttons">${button(act,'check','저장','primary')}</div></form>${extra}`)
  $('#name').select()
  $('#nameForm').onsubmit=e=>{e.preventDefault();handle(act)}
}
function download(text,ext){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:ext==='zip'?'application/zip':ext==='json'?'application/json':'text/plain;charset=utf-8'}))
  a.download=state.name.replace(/[\\/:*?"<>|]/g,'_')+'.'+ext
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
let allCuts=false
function result() {
  const list=allCuts?state.cuts:[current()]
  outputPhotos=usedPhotos(list,state.library)
  const hasPhotos=outputPhotos.length>0
  openModal('프롬프트',`<div class="row segments">
    <div class="toggle">${button('single','','현재 '+db.unit,!allCuts?'on':'')}${button('all','','전체 '+db.unit,allCuts?'on':'')}</div>
    <div class="toggle">${button('ko','','한국어',!state.english?'on':'')}${button('en','','English',state.english?'on':'')}</div></div>
    <textarea id="output" rows="${hasPhotos?7:12}" aria-label="완성된 프롬프트">${esc(compose(list,state.english,state.library,outputPhotos))}</textarea>
    ${attachments()}
    <p class="note">${state.english?'직접 입력한 내용은 원문을 유지합니다. ':''}여기서 수정한 문구는 저장되지 않아요. 프로젝트 파일에는 사용하지 않은 사진까지 보관함 전체가 포함돼요.</p>
    <div class="row buttons">${button('json','download','프로젝트 저장','plain','보관함 전체를 포함한 프로젝트 저장')}${button('txt','file-text','TXT','outline')}${hasPhotos?button('zip','download','ZIP','outline')+button('copy','copy','글만 복사','outline')+button('together','images','함께 복사','primary'):button('copy','copy','복사하기','primary')}</div>`,true)
}
function presets(){
  const rows=(list,custom)=>list.map(([name],i)=>`<div class="row preset">${button('apply:'+custom+':'+i,custom?'bookmark':'film',esc(name))}
    ${custom?button('delPreset:'+i,'trash-2','','small','프리셋 삭제'):''}</div>`).join('')
  openModal(isImage()?'이미지 프리셋':'영상 프리셋',`<p>현재 ${db.unit}의 설정만 바뀌고 직접 입력한 설명은 유지돼요.</p>
    <h3>기본 프리셋</h3>${rows(db.presets,0)}<h3>내 프리셋</h3>${rows(state.presets,1)}
    ${button('newPreset','plus','현재 설정을 프리셋으로 저장','outline full')}`)
}
function movement() {
  const index=current().settings.motion
  openModal('카메라 무빙 예시',`<canvas width="800" height="420" aria-label="텐트 주변을 촬영한 카메라 움직임 예시"></canvas>
    <div class="row segments motions">${db.groups.motion[2].map(([n],i)=>button('move:'+i,'',n,index===i?'picked':'')).join('')}</div>
    <p>${option(current().settings,'motion')[2]}</p><div class="row buttons">${button('pause','pause','일시정지','outline')}${button('close','check','완료','primary')}</div>`,true)
  const canvas=$('canvas')
  let elapsed=0,last=performance.now(),playing=index!==0&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  const control=$('[data-act="pause"]')
  control.hidden=index===0
  const caption=()=>control.innerHTML=playing?icon('pause')+'일시정지':icon('play')+'재생'
  caption()
  control.onclick=()=>{playing=!playing;caption();if(playing){last=performance.now();requestAnimationFrame(frame)}}
  function frame(now){
    if(!dialog.open||!canvas.isConnected)return
    if(playing) elapsed+=now-last
    last=now
    drawLandscape(canvas,index,Math.min(1,(elapsed%3900)/3200))
    if(playing) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
let pendingProject
function handle(action,trigger){
  const [act,arg,idx] = action.split(':')
  const cut=current(), list=state.cuts, i=state.index, n=Number(arg)
  const name=$('#name')?.value.trim()
  const record=()=>state.library.find(r=>r.id===arg)
  switch(act){
    case 'compare':preview(!trigger.classList.contains('on'));return
    case 'film':return updateCinema(arg,Number(idx),trigger)
    case 'strength':return updateCinema('strength',n,trigger)
    case 'flow':cut.settings.flow=cut.settings.flow===n?0:n;choices();save();return
    case 'unsound':cut.settings[arg]=0;choices();save();return
    case 'resetSound':
      for(const key of soundKeys)cut.settings[key]=db.defaults[key]
      choices();save();return
    case 'library':return launchLibrary()
    case 'libraryBack':return libraryPanel()
    case 'filter':filterKind=n;return libraryPanel()
    case 'recordNew':return recordForm()
    case 'record':
      if(!dialog.open){picker=null;filterKind=-1;searchTerm=''}
      return recordForm(record())
    case 'remove':return confirmAction('자료 삭제',esc(record().name)+' 자료를 보관함과 두 모드의 연결된 모든 항목에서 삭제할까요? 본문에는 이름만 남아요.','removeYes:'+arg,'삭제')
    case 'removeYes':return removeRecord(record())
    case 'mention':{
      const field=$('#text-'+arg)
      return showSuggestions(field,field.selectionStart,field.selectionEnd,false)
    }
    case 'mode':return changeMode(arg)
    case 'toVideo':return toVideo()
    case 'insert':return insertRecord(record())
    case 'switch':document.body.classList.toggle('editScene');return
    case 'close': return dialog.close()
    case 'guide': return openModal('사용 가이드',db.guide.map(([t,d])=>`<h3>${t}</h3><p>${d}</p>`).join(''))
    case 'info': return arg==='preview'? openModal(...db.guide[1]) : openModal(db.groups[arg][0],'<p>'+db.groups[arg][1]+'</p>')
    case 'expand':return openModal('장면 미리보기',still(true,!!$('.compare.on'))+'<p class="note">'+option(cut.settings,cut.ref)[0]+' 참고 이미지 · '+db.guide[1][1]+'</p>',true)
    case 'tab':
      tab=n;drawTabs();choices();$('#options').scrollTop=0
      return
    case 'choose':{
      const index=Number(idx)
      const override=Object.keys(cinema.overrides).find(k=>cut.settings[k]&&cinema.overrides[k].includes(arg))
      if(override){
        cut.settings[override]=0
        if(cut.ref===override)cut.ref=cut.settings.optics?'optics':db.startRef
      }
      const clearHorizon=arg==='composition'&&index===3&&cut.settings.horizon
      if(clearHorizon)cut.settings.horizon=0
      cut.settings[arg]=index
      if(references.includes(arg)) cut.ref=/^(shot|style|angle|optic|art)-/.test(option(cut.settings,arg)[4])?arg:db.startRef
      if(arg==='lens')setFocal(cut,index)
      if(isImage()&&arg==='shot'&&index>1)cut.settings.whole=0
      if(arg==='lens'||override||clearHorizon||isImage()&&['ratio','shot'].includes(arg)) choices()
      else trigger.closest('section').innerHTML=group(arg)
      const selected=$('[data-act="'+action+'"]')
      selected.focus({preventScroll:true})
      preview();save()
      return
    }
    case 'seconds':cut.settings.duration=n;choices();preview();save();return
    case 'motion':return movement()
    case 'move':cut.settings.cameraPath=0;cut.settings.motion=n;choices();save();return movement()
    case 'pause':return
    case 'reset':return confirmAction(db.settingsLabel+' 설정 초기화','현재 '+db.unit+' 설정을 기본값으로 바꿉니다. 직접 쓴 설명은 유지돼요.','resetYes','초기화')
    case 'resetYes':cut.settings={...db.defaults};cut.ref=db.startRef;break
    case 'example':{
      const empty=db.fields.filter(([k])=>!cut.text[k]?.trim())
      if(!empty.length) return notify('이미 모든 항목이 채워져 있어요.')
      empty.forEach(([k,,,,example])=>cut.text[k]=example)
      fields();save();return notify('비어 있는 항목에 예시를 채웠어요.')
    }
    case 'empty':return confirmAction('장면 설명 비우기','현재 '+db.unit+' 설명을 지울까요?','emptyYes','비우기')
    case 'emptyYes':cut.text={};break
    case 'add':case 'duplicate':
      list.splice(i+1,0,act==='add'?freshCut(cut.settings,cut.ref):structuredClone(cut))
      state.index++
      if(act==='duplicate'&&current().name) current().name+=' 복사본'
      notify(act==='add'?'설정을 이어받은 새 '+db.unit+' 추가 완료':'장면 설명과 설정을 복제했어요.')
      $('#scene').scrollTop=0
      break
    case 'select':state.index=n;break
    case 'edit':return editName(db.unit+' 이름',cutTitle(list[n],n),'cutName:'+n,
       `<div class="row buttons wrap">${n>0?button('left:'+n,'','앞으로 이동','outline'):''}${n<list.length-1?button('right:'+n,'','뒤로 이동','outline'):''}
       ${button('delete:'+n,'trash-2','삭제','danger')}</div>`)
    case 'cutName':list[n].name=name;break
    case 'left':case 'right':{
      const dest=n+(act==='left'?-1:1)
      list.splice(dest,0,...list.splice(n,1))
      state.index=list.indexOf(cut)
      break
    }
    case 'delete':return confirmAction(db.unit+' 삭제','선택한 항목의 설정과 설명을 삭제할까요?','deleteYes:'+n,'삭제')
    case 'deleteYes':
      list.splice(n,1)
      if(!list.length) list.push(freshCut())
      state.index=list.includes(cut)?list.indexOf(cut):Math.min(n,list.length-1)
      break
    case 'project':return editName('프로젝트 이름',state.name,'projectName',
      '<p class="note">프로젝트 파일에는 사용하지 않은 사진까지 보관함 전체가 포함돼요.</p><div class="row buttons wrap">'+button('new','plus','새 프로젝트','plain')+button('import','folder-open','파일 열기','outline')+button('json','download','저장','outline')+'</div><input type="file" hidden id="load" accept=".json,application/json">')
    case 'projectName':state.name=name||'새 프로젝트';break
    case 'json':return exportProject()
    case 'import':return $('#load').click()
    case 'loadYes':adoptProject(importLibrary(pendingProject,state.library));pendingProject=null;tab=0;break
    case 'new':return confirmAction('새 프로젝트','현재 모드의 작업이 지워집니다. 필요한 경우 먼저 프로젝트를 파일로 저장하세요.','newYes','새로 만들기')
    case 'newYes':state={...initial(),library:state.library,presets:state.presets};tab=0;break
    case 'presets':return presets()
    case 'newPreset':return editName('프리셋 이름','','savePreset')
    case 'savePreset':
      if(!name){$('#name').focus();return}
      state.presets.push([name,{...cut.settings}]);save();return presets()
    case 'apply':{
      const settings=(n?state.presets:db.presets)[Number(idx)][1]
      cut.settings={...db.defaults,...settings}
      cut.ref=cut.settings.optics?'optics':cut.settings.lens?'lens':cut.settings.cineLight?'cineLight':(isImage()||cut.settings.style)?'style':'shot'
      matchModel(cut)
      notify('프리셋을 적용했어요.')
      break
    }
    case 'delPreset':return confirmAction('프리셋 삭제','이 프리셋을 삭제할까요?','delYes:'+n,'삭제')
    case 'delYes':state.presets.splice(n,1);save();return presets()
    case 'generate':case 'single':allCuts=false;return result()
    case 'export':case 'all':allCuts=true;return result()
    case 'ko':case 'en':state.english=act==='en';save();return result()
    case 'txt':return download($('#output').value,'txt')
    case 'copy':return copyText(trigger)
    case 'photoCopy':return copyReferences(n)
    case 'together':return copyReferences()
    case 'zip':return zipReferences()
    default:return
  }
  dialog.close()
  render()
}
async function copyText(btn) {
  const original=btn.innerHTML
  const output=$('#output')
  try { await navigator.clipboard.writeText(output.value) }
  catch {
    output.select()
    if(!document.execCommand('copy')) {btn.textContent='직접 복사해 주세요';return}
  }
  btn.innerHTML=icon('check')+'복사 완료'
  setTimeout(()=>btn.innerHTML=original,1800)
}
document.addEventListener('click',e=>{
  if(e.target.dataset?.tone)return tuneSound(e.target)
  const btn=e.target.closest('button[data-act]')
  if(btn) handle(btn.dataset.act,btn)
  if(e.target===dialog) {
    const rect=dialog.getBoundingClientRect()
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) dialog.close()
  }
})
document.addEventListener('input',e=>{
  const key=e.target.dataset.key
  if(e.target.dataset.tone)return tuneSound(e.target)
  if(key){
    const field=e.target
    current().text[key]=field.value
    refreshLinks();save()
    mentionInput(field,e)
  }
})
document.addEventListener('change',async e=>{
  const el=e.target
  if(el.dataset.check)return changeCheck(el)
  if(el.dataset.link)return linkRecord(el.dataset.link,el.checked)
  if(el.id==='seconds') {
    current().settings.duration=Math.min(120,Math.max(1,Math.round(Number(el.value)||current().settings.duration)))
    el.value=current().settings.duration
    document.querySelectorAll('.duration button').forEach(b=>b.classList.toggle('picked',b.dataset.act==='seconds:'+el.value))
    preview();save()
  }
  if(el.id==='load' && el.files[0]){
    try{
      pendingProject=await readProject(await el.files[0].text())
      confirmAction('프로젝트 열기',(pendingProject.mode==='image'?'이미지':'영상')+' 작업과 프리셋을 교체하고, 보관함 자료는 합칩니다.','loadYes','열기')
    } catch {openModal('파일 열기 실패','<p>Framekit에서 저장한 프로젝트 JSON 파일을 선택해 주세요.</p>')}
  }
})
startEditor()

