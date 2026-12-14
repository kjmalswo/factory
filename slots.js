const slotKey=i=>storageKey+'-slot-'+i
function slotPanel(message=''){
  try{
    const cards=Array.from({length:db.slotCount},(_,i)=>{
      const raw=localStorage.getItem(slotKey(i))
      let entry
      try{if(raw)entry=JSON.parse(raw)}catch{}
      const info=entry?.project?.cuts?.length
        ? `<strong>${esc(entry.project.name)}</strong><small>${entry.project.cuts.length}컷 · ${new Date(entry.time).toLocaleString('ko-KR')}</small>`
        : raw?'저장 파일 오류':'빈 저장칸'
      return `<div class="slot"><b>${number(i+1)}</b><div>${info}</div>
        ${entry?button('restore:'+i,'','불러오기','outline'):''}
        ${button('write:'+i,'',raw?'덮어쓰기':'현재 양식 저장',raw?'outline':'primary')}</div>`
    }).join('')
    openModal('현재 양식 저장 · 불러오기',`<p class="intro">이 브라우저에 전체 컷, 설정, 장면 설명, 보관함과 프리셋을 저장합니다. 자동 저장과 별개로 유지됩니다.</p>
      ${message?'<p role="status" class="slotMessage">'+message+'</p>':''}${cards}`,true)
  }catch{openModal('저장 공간 오류','브라우저의 사이트 데이터 저장 권한을 확인하세요.')}
}
function writeSlot(i,confirmed){
  try{
    if(!confirmed&&localStorage.getItem(slotKey(i))){
      return confirmAction('양식 덮어쓰기',(i+1)+'번에 저장된 양식을 현재 프로젝트로 교체할까요?','overwrite:'+i,'덮어쓰기')
    }
    localStorage.setItem(slotKey(i),JSON.stringify({project:state,tab,time:Date.now()}))
    slotPanel((i+1)+'번에 저장했습니다.')
  }catch{slotPanel('저장하지 못했습니다. 브라우저의 저장 공간과 권한을 확인하세요.')}
}
function restoreSlot(i){
  try{
    const entry=JSON.parse(localStorage.getItem(slotKey(i)))
    const project=parseProject(JSON.stringify(entry.project))
    // Keep additional local records without renaming any saved references.
    const extras=importLibrary({library:state.library,cuts:[]},project.library)
    project.library=extras.library
    localStorage.setItem(storageKey,JSON.stringify(project))
    state=project
    tab=Number.isInteger(entry.tab)&&db.tabs[entry.tab]?entry.tab:0
  }catch{return slotPanel('불러오지 못했습니다. 저장 데이터와 남은 공간을 확인하세요.')}
  dialog.close()
  render()
  $('#scene').scrollTop=0
  $('#options').scrollTop=0
  notify((i+1)+'번 양식을 불러왔어요.')
}
