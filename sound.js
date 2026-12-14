const soundTab='audio-lines'
const soundKeys=['flow',...Object.keys(db.sound.sliders),...Object.keys(db.checks[soundTab]),...Object.keys(db.legacySound)]
const toggleKeys=Object.values(db.checks).flatMap(group=>Object.keys(group))

function validSettings(s){
  const db=videoDB
  if(!s||typeof s!=='object'||Array.isArray(s))return false
  // Older projects have no inline film settings, sound design or quick checks.
  for(const key of [...cinema.keys,'strength',...soundKeys,...toggleKeys]){
    if(!Object.hasOwn(s,key))s[key]=db.defaults[key]
  }
  return Object.keys(db.defaults).every(key=>{
    const n=s[key]
    if(!Number.isInteger(n)||n<0)return false
    if(key==='duration')return n>0&&n<=120
    if(key==='strength')return n<cinema.strengths.length
    if(toggleKeys.includes(key))return n<=1
    if(key==='flow')return n<=db.sound.flow.length
    if(db.sound.sliders[key])return n<=db.sound.sliders[key][1].length
    if(db.legacySound[key])return n<db.legacySound[key].length
    return n<db.groups[key][2].length
  })
}

function quickChecks(section,s){
  const checks=Object.entries(db.checks[section]).map(([key,[name]])=>{
    const disabled=section===soundTab&&s.silent&&key!=='silent'
    return `<label class="quick"><input type="checkbox" data-check="${key}" ${s[key]?'checked':''} ${disabled?'disabled':''}>${name}</label>`
  }).join('')
  return `<div class="checks">${checks}</div>`
}
function sliderRow(key,s){
  const [label,levels]=db.sound.sliders[key]
  const n=s[key],value=n||Math.ceil(levels.length/2)
  const blocked=key==='music'&&s.noMusic
  const reading=blocked?'제외됨':n?levels[n-1]:'미지정'
  return `<div class="sliderBox ${n&&!blocked?'tuned':''}">
    <div class="row"><label for="f-${key}">${label}</label>
    <button data-act="unsound:${key}" title="${label} 설정 해제" ${!n||blocked?'disabled':''}>${reading}${n&&!blocked?icon('x',13):''}</button></div>
    <input type="range" id="f-${key}" min="1" max="${levels.length}" value="${value}" data-tone="${key}" aria-valuetext="${reading}" ${blocked?'disabled':''} style="--level:${(value-1)*100/(levels.length-1)}%">
    <div class="ends"><span>${levels[0]}</span><span>${levels.at(-1)}</span></div>
  </div>`
}
function soundPanel(s){
  const legacy=Object.entries(db.legacySound).filter(([k])=>s[k]).map(([key,items])=>
    button('unsound:'+key,'x',items[s[key]][0],'outline','이전 설정 해제 · '+items[s[key]][0])).join('')
  return `<section class="soundPanel">
    <div class="row groupTitle"><h2>사운드 디자인</h2><div class="spacer"></div>${button('resetSound','rotate-ccw','사운드 초기화','mini')}</div>
    <p class="intro">구체적인 소리는 장면 설명에 적고, 여기서는 어떻게 들릴지 정하세요.</p>
    ${quickChecks(soundTab,s)}
    ${s.silent?'<p class="note">대사와 사운드 설정은 저장되지만 무음인 동안에는 프롬프트에서 빠집니다.</p>':`
      ${legacy?'<div class="legacy">이전 버전에서 가져온 지시 '+legacy+'</div>':''}
      <div class="soundSummary" aria-live="polite">${soundSummary(s)}</div>
      <div class="row groupTitle"><h2>시간에 따른 강약</h2></div>
      <div class="grid flow">${db.sound.flow.map(([name,,,path],i)=>`
        <button class="card" data-act="flow:${i+1}" aria-pressed="${s.flow===i+1}">
          <svg viewBox="0 0 120 44" aria-hidden="true"><path d="${path} V44 H0 Z" fill="currentColor" stroke="none" opacity=".11"/><path d="${path}"/></svg>
          <strong>${name}</strong>
        </button>`).join('')}</div>
      ${db.sound.sections.map(([symbol,title,keys])=>`
        <section class="soundBlock">
          <div class="row groupTitle">${icon(symbol)}<h2>${title}</h2></div>
          <div class="sliderGrid">${keys.map(k=>sliderRow(k,s)).join('')}</div>
        </section>`).join('')}`}
    </section>`
}
function soundSummary(s){
  return esc(soundInstructions(s,false)||'슬라이더를 움직이면 여기에 사운드 지시문이 표시돼요. 지정한 값만 프롬프트에 들어갑니다.')
}
function tuneSound(el){
  const key=el.dataset.tone
  const s=current().settings
  const n=s[key]=Number(el.value)
  const box=el.closest('.sliderBox'), reset=box.querySelector('button')
  const name=db.sound.sliders[key][1][n-1]
  box.classList.add('tuned')
  el.style.setProperty('--level',(n-1)*100/(el.max-1)+'%')
  el.setAttribute('aria-valuetext',name)
  reset.disabled=false
  reset.innerHTML=name+icon('x',13)
  $('.soundSummary').textContent=soundInstructions(s,false)
  save()
}
function changeCheck(el){
  const s=current().settings,key=el.dataset.check
  s[key]=Number(el.checked)
  if(s.whole&&s.shot>1){s.shot=1;current().ref='shot';preview()}
  if(s.noZoom&&s.cameraPath===1)s.cameraPath=0
  if(s.horizon&&s.composition===3){
    s.composition=0
    if(current().ref==='composition')current().ref=db.startRef
    preview()
  }
  choices()
  document.querySelector('[data-check="'+key+'"]').focus({preventScroll:true})
  save()
}
