const videoDB=window.GAME_DB
const configFor=mode=>mode==='image'?videoDB.image:videoDB
const isImage=()=>db.mode==='image'
const projects={}
let database
function settingsOK(settings,config){
  if(config.mode==='video')return validSettings(settings)
  if(!settings||typeof settings!=='object')return false
  return Object.keys(config.defaults).every(key=>{
    const max=key==='strength'?cinema.strengths.length:config.groups[key]?.[2].length??2
    return Number.isInteger(settings[key])&&settings[key]>=0&&settings[key]<max
  })
}
function adoptProject(project){
  projects[project.mode]=project
  projects.image.library=projects.video.library=project.library
  state=project
  db=configFor(project.mode)
  tab=0
}
function changeMode(mode){
  if(mode===db.mode)return
  dismissSuggestions()
  adoptProject(projects[mode])
  document.body.classList.remove('editScene')
  $('#scene').scrollTop=$('#options').scrollTop=0
  render()
}
function modes(){
  return '<div class="modeTabs" role="group" aria-label="프롬프트 종류">'+
    [['image','이미지','image'],['video','영상','video']].map(([mode,label,symbol])=>
      `<button data-act="mode:${mode}" aria-pressed="${mode===db.mode}">${icon(symbol,17)}${label}</button>`).join('')+'</div>'
}
function toVideo(){
  const source=current(),s=source.settings
  const t={...videoDB.defaults}
  for(const key of Object.keys(s))if(Object.hasOwn(t,key)&&!['shot','style','ratio'].includes(key))t[key]=s[key]
  t.shot=s.shot? s.shot-1:1
  t.style=[0,0,0,4,0,0,0,2][s.style]
  // Retain the original still aspect ratio including portrait formats.
  const target=freshCut(t,'shot')
  const {subject,setting,mood,details,lettering,exclude}=source.text
  target.text={subject:[subject,details,lettering].filter(Boolean).join('\n'),setting:setting||'',mood:mood||'',exclude:exclude||''}
  target.text.subject=[target.text.subject,option(s,'style')[state.english?3:2]].filter(Boolean).join('\n')
  target.links=[...source.links]
  target.name=source.name||cutTitle(source,state.index)
  target.settings.ratio=s.ratio
  target.ref=['optics','cineLight','angle','composition','lens','depth'].includes(source.ref)?source.ref:'shot'
  projects.video.cuts.push(target)
  projects.video.index=projects.video.cuts.length-1
  changeMode('video')
  notify('새 영상 컷을 추가했어요. 영상 생성 도구에 첫 프레임을 첨부하세요.')
}
function imageSize(s,index=s.size){
  const [x,y]=option(s,'ratio')[0].split(':').map(Number)
  const scale=db.groups.size[2][index][2]/Math.max(x,y)
  return Math.round(x*scale)+' × '+Math.round(y*scale)+' px'
}
function openStorage(){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('framekit-workspace',1)
    open.onupgradeneeded=()=>open.result.createObjectStore('projects')
    open.onerror=()=>reject(open.error)
    open.onsuccess=()=>{
      database=open.result
      const request=database.transaction('projects').objectStore('projects').get('active')
      request.onsuccess=()=>resolve(request.result)
      request.onerror=()=>reject(request.error)
    }
  })
}
function persist(){
  const data={active:db.mode,video:projects.video,image:projects.image}
  const saved=$('#saved')
  const failed=()=>saved.innerHTML=icon('cloud-off')+'저장 실패 · 내보내기 권장'
  const success=()=>saved.innerHTML=icon('circle-check',16)+'자동 저장됨'
  try{
    if(!database){
      if(state.library.some(r=>r.photo))return failed()
      localStorage.setItem(storageKey,JSON.stringify(data))
      success()
      return
    }
    const tx=database.transaction('projects','readwrite')
    tx.oncomplete=success
    tx.onabort=failed
    tx.objectStore('projects').put(data,'active')
  }catch{failed()}
}
async function startEditor(){
  let data
  try{data=await openStorage()}catch{database=null}
  try{
    data??=JSON.parse(localStorage.getItem(storageKey)||'null')
    if(data?.active){
      projects.video=parseProject(data.video)
      projects.image=parseProject(data.image)
    }else if(data)projects.video=parseProject(data)
  }catch{
    document.body.textContent='저장한 프로젝트를 읽을 수 없습니다. 기존 데이터를 보호하기 위해 자동 저장이 중단되었습니다.'
    return
  }
  projects.video??=initial(videoDB)
  projects.image??=initial(videoDB.image)
  adoptProject(data?.active==='image'?projects.image:projects.video)
  render()
}
