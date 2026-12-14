// Text mentions remain easy to edit in plain text. Fixed cut links use stable IDs.
const mentionPattern = /@\[([^\[\]\r\n]+)\]/g
const mention = name => '@['+name+']'
const recordId = () => crypto.randomUUID()
function validateLibrary(project){
  project.library??=[]
  if(!Array.isArray(project.library))throw Error()
  const ids=new Set(),names=new Set()
  for(const item of project.library){
    if(!item||typeof item.id!=='string'||!/^[a-zA-Z0-9_-]+$/.test(item.id)||ids.has(item.id)||
      typeof item.name!=='string'||!item.name.trim()||/[\[\]\r\n]/.test(item.name)||names.has(item.name)||
      typeof item.description!=='string'||!Number.isInteger(item.kind)||!db.recordTypes[item.kind])throw Error()
    ids.add(item.id);names.add(item.name)
  }
  for(const cut of project.cuts){
    cut.links??=[]
    if(!Array.isArray(cut.links)||!cut.links.every(id=>ids.has(id)))throw Error()
  }
}
function rewriteLinks(cuts,rename){
  if(picker&&cuts===state.cuts){
    const offset=pos=>picker.field.value.slice(0,pos).replace(mentionPattern,(token,name)=>rename.get(name)??token).length
    picker.start=offset(picker.start)
    picker.end=offset(picker.end)
  }
  for(const cut of cuts)for(const [key] of db.fields){
    if(cut.text[key])cut.text[key]=cut.text[key].replace(mentionPattern,(token,name)=>rename.get(name)??token)
  }
}
function importLibrary(project,existing){
  // Preserve local entries and remap incoming conflicts without changing other cuts.
  const records=[...existing],ids=new Map(),names=new Map()
  for(const item of project.library){
    let target=records.find(r=>r.name===item.name&&r.kind===item.kind&&r.description===item.description)
    if(!target){
      target={...item}
      if(records.some(r=>r.id===target.id))target.id=recordId()
      let i=2
      while(records.some(r=>r.name===target.name))target.name=item.name+' ('+(i++)+')'
      records.push(target)
    }
    ids.set(item.id,target.id)
    names.set(item.name,mention(target.name))
  }
  for(const cut of project.cuts)cut.links=cut.links.map(id=>ids.get(id))
  rewriteLinks(project.cuts,names)
  project.library=records
  return project
}
function cutRecords(cut,library,includeHidden=false){
  const mentions=new Set()
  const byName=new Map(library.map(r=>[r.name,r]))
  const texts=db.fields.map(([key])=>{
    if(!includeHidden&&cut.settings.silent&&['dialogue','audio'].includes(key))return ''
    return (cut.text[key]||'').trim().replace(mentionPattern,(token,name)=>{
      const item=byName.get(name)
      if(!item)return token
      mentions.add(item.id)
      return item.name
    })
  })
  const records=library.filter(r=>mentions.has(r.id)||cut.links?.includes(r.id))
  return {texts,records,mentions}
}
let picker=null,filterKind=-1,searchTerm=''
document.querySelector('dialog').addEventListener('close',()=>{
  if(!dialog.open&&picker){
    const {field,start,end}=picker
    picker=null
    field.focus()
    field.setSelectionRange(start,end)
  }
})
function recordChips(){
  const {records}=cutRecords(current(),state.library)
  return `<div class="recordChips">${button('library','folder-open','자료 보관함','attach')}${records.map(r=>
    button('record:'+r.id,db.recordTypes[r.kind][2],esc(r.name),'linked',r.name+' 수정')).join('')}</div>`
}
function refreshLinks(){
  $('#attached').innerHTML=recordChips()
}
function launchLibrary(field,typed=false){
  filterKind=-1;searchTerm=''
  picker=field?{field,start:Math.max(0,field.selectionStart-Number(typed)),end:field.selectionEnd}:null
  libraryPanel()
}
function libraryPanel(){
  const title=picker?'커서에 자료 삽입':'자료 보관함'
  openModal(title,`<p class="intro">${picker?'이름을 선택하면 입력하던 위치에 삽입됩니다.':'이 컷에 쓸 자료를 체크하세요. 본문에 삽입한 자료는 자동으로 연결됩니다.'}</p>
    <div class="libTools"><input type="search" id="recordSearch" aria-label="자료 검색" placeholder="이름이나 설명 검색" value="${esc(searchTerm)}">
    ${button('recordNew','plus','자료 등록','primary')}</div>
    <div class="libFilters">${['전체',...db.recordTypes.map(r=>r[0])].map((label,i)=>button('filter:'+(i-1),'',label,i-1===filterKind?'picked':'')).join('')}</div>
    <div id="records"></div>
    <div class="row buttons"><span id="linkedCount"></span><div class="spacer"></div>${button('close','',picker?'취소':'완료','outline')}</div>`,true)
  renderList()
  $('#recordSearch').oninput=e=>{searchTerm=e.target.value;renderList()}
  if(picker)$('#recordSearch').focus()
  $('#recordSearch').onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing){
      e.preventDefault()
      $('#records .recordPick')?.click()
    }
  }
}
function renderList(){
  const cut=current()
  const query=searchTerm.trim().toLowerCase()
  const list=state.library.filter(r=>(filterKind<0||filterKind===r.kind)&&(r.name+' '+r.description).toLowerCase().includes(query))
  const {mentions}=cutRecords(cut,state.library,true)
  $('#records').innerHTML=list.map(r=>{
    const [type,,sym]=db.recordTypes[r.kind]
    const linked=mentions.has(r.id)
    const inner=`<span class="recordText"><strong>${icon(sym,16)}${esc(r.name)} <small>${type}</small></strong>
      <span>${esc(r.description)}</span></span>`
    const control=picker?button('insert:'+r.id,'',inner,'recordPick'):
      `<label class="recordPick"><input data-link="${r.id}" type="checkbox" ${cut.links.includes(r.id)?'checked':''}>${inner}</label>`
    return `<div class="recordRow">${control}${linked?'<small class="mentioned">본문 연결</small>':''}
      ${button('record:'+r.id,'pencil','','small',r.name+' 수정')}</div>`
  }).join('')||`<p class="emptyRecords">${state.library.length?'일치하는 자료가 없습니다.':'자료 등록을 눌러 첫 등장인물이나 공간을 저장하세요.'}</p>`
  if(!picker)$('#linkedCount').textContent='현재 컷에 '+cutRecords(cut,state.library).records.length+'개 연결'
}
function linkRecord(id,checked){
  const cut=current()
  cut.links=cut.links.filter(x=>x!==id)
  if(checked)cut.links.push(id)
  $('#linkedCount').textContent='현재 컷에 '+cutRecords(cut,state.library).records.length+'개 연결'
  refreshLinks();save()
}
function insertRecord(item){
  const {field,start,end}=picker
  field.setRangeText(mention(item.name),start,end,'end')
  current().text[field.dataset.key]=field.value
  picker=null
  dialog.close()
  field.focus()
  refreshLinks();save()
}
function recordForm(item){
  const initialKind=item?.kind??Math.max(0,filterKind)
  openModal(item?'자료 수정':'자료 등록',`<form id="recordForm">
    <div class="recordKinds">${db.recordTypes.map(([name,,sym],i)=>`
      <label><input type="radio" name="kind" value="${i}" ${i===initialKind?'checked':''}>${icon(sym,16)}${name}</label>`).join('')}</div>
    <label>이름<input id="recordName" required maxlength="100" value="${esc(item?.name||'')}"></label>
    <label>고정 정보<textarea id="recordBody" required rows="5">${esc(item?.description||'')}</textarea></label>
    <p class="note">${item?'수정하면 연결된 모든 컷이 바뀝니다.':'이 브라우저에서 새 프로젝트를 만들 때도 보관함에 남습니다.'}</p>
    ${!item&&!picker?'<label class="quick"><input id="attachNew" type="checkbox" checked>현재 컷에 바로 연결</label>':''}
    <div class="row buttons">${item?button('remove:'+item.id,'trash-2','삭제','danger'):''}<div class="spacer"></div>
    ${button('libraryBack','','목록','outline')}<button type="submit" class="primary">${!item&&picker?'저장하고 삽입':'저장'}</button></div>
  </form>`,true)
  const form=$('#recordForm'),name=$('#recordName'),body=$('#recordBody')
  const setHints=()=>{
    const type=db.recordTypes[form.elements.kind.value]
    name.placeholder=type[3];body.placeholder=type[4]
  }
  form.onchange=setHints
  setHints();name.focus()
  form.oninput=e=>e.target.setCustomValidity('')
  form.onsubmit=e=>{
    e.preventDefault()
    const label=name.value.trim(),desc=body.value.trim()
    if(!label||/[\[\]]/.test(label))name.setCustomValidity('대괄호 없이 이름을 입력하세요.')
    if(state.library.some(r=>r!==item&&r.name===label))name.setCustomValidity('이미 사용 중인 이름입니다. 구분할 이름을 입력하세요.')
    if(!desc)body.setCustomValidity('고정 정보를 입력하세요.')
    if(!form.reportValidity())return
    const entry=item||{id:recordId()}
    if(item&&label!==item.name)rewriteLinks(state.cuts,new Map([[item.name,mention(label)]]))
    Object.assign(entry,{name:label,kind:Number(form.elements.kind.value),description:desc})
    if(!item){
      state.library.unshift(entry)
      if($('#attachNew')?.checked)current().links.push(entry.id)
      if(picker)return insertRecord(entry)
    }
    syncLibrary()
  }
}
function syncLibrary(){
  fields()
  if(picker)picker.field=document.querySelector('[data-key="'+picker.field.dataset.key+'"]')
  save()
  searchTerm='';filterKind=-1
  libraryPanel()
}
function removeRecord(item){
  for(const cut of state.cuts)cut.links=cut.links.filter(id=>id!==item.id)
  rewriteLinks(state.cuts,new Map([[item.name,item.name]]))
  state.library=state.library.filter(r=>r!==item)
  syncLibrary()
}
