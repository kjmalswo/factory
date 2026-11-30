'use strict';
const saveKey='portside.company.v'+DB.version;
function restore(){
  try {
    const s=JSON.parse(localStorage.getItem(saveKey));
    if(s?.version===DB.version && s.player?.milestones && s.market && s.firms && Array.isArray(s.cargos)) {
      s.setup??={...foundingDefaults(),sector:Catalog.startup.legacySector};restoreIndustry(s);return s;
    }
  } catch {}
  return null;
}
let S=restore(), timer=null, clockStarted=0, clockFraction=0, toastTimer=null, founding=!S, draft=foundingDefaults();
const U={page:null,site:'office',material:DB.raw[0],buyer:DB.ai.firms.find(d=>!d.raw).id,contractQty:DB.operations.batch[0],resaleQty:DB.trade.lots[0],raw:DB.raw[0],product:S?.player.catalog[0],sku:S?.player.catalog[0],tab:'raw',route:'road',qty:DB.trade.lots[0],batch:DB.operations.batch[0],exportQty:DB.trade.lots[0],firm:DB.ai.firms[0].id,speed:0};
const root=document.getElementById('app');
document.title=T.title;
function notice(msg) {
  const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800);
}
function save(announce=false){
  try{recordFinances(S);localStorage.setItem(saveKey,JSON.stringify(S));if(announce)notice(T.saved);}
  catch{notice(T.saveFail);}
}
function clockProgress(now=performance.now()) {
  return timer===null?clockFraction:clamp(clockFraction+(now-clockStarted)/DB.calendar.speeds[U.speed],0,1);
}
function stopClock() {
  clockFraction=clockProgress();clearTimeout(timer);timer=null;
}
function tick() {
  const running=timer!==null;
  stopClock();clockFraction=0;
  try{
    day(S);save();
    if(running && !S.over) runClock();
    render();
  }catch(error){stopClock();notice(error.message);render();}
}
function runClock() {
  requireOffice(S);if(S.over) fail('insolvent');
  clockStarted=performance.now();
  timer=setTimeout(tick,(1-clockFraction)*DB.calendar.speeds[U.speed]);
}
function toggleClock() {
  if(timer) stopClock();
  else runClock();
}
function nav(id) {
  if(id==='design') stopClock();
  U.focusWindow=U.page!==id;
  U.page=id;
}
function render() {
  const focus=document.activeElement, prior=root.contains(focus)?focus.dataset:{};
  const inputName=focus instanceof HTMLInputElement ? focus.name : null;
  const selection=inputName?[focus.selectionStart,focus.selectionEnd]:null;
  if(founding) {
    root.innerHTML=foundingScreen(draft,!!S);
    Harbor.mount(document.getElementById('found-canvas'),()=>({s:{player:{sites:[]}},id:'office',region:Catalog.regions[draft.region]}),()=>{});
    return;
  }
  const opening=U.focusWindow;
  renderWorld();
  if(opening) return;
  const field=prior.field?'[data-field="'+prior.field+'"]':prior.tech?'[data-tech="'+prior.tech+'"]':null;
  const action=prior.act?'[data-act="'+prior.act+'"]'+(prior.id?'[data-id="'+prior.id+'"]':''):null;
  const selector=field||action||(inputName?'input[name="'+inputName+'"]':null);
  const replacement=selector && root.querySelector(selector);
  if(replacement){
    replacement.focus({preventScroll:true});
    if(selection?.[0]!=null) replacement.setSelectionRange(...selection);
  }
}
function closeWindow() {
  windowDrag=null;
  const previous=U.page;
  U.page=null;render();
  const opener=root.querySelector('.world-dock [data-id="'+previous+'"]');
  (opener||document.getElementById('map-canvas')).focus({preventScroll:true});
}
function updateGuide(step) {
  S.guideStep=DB.tutorial[step]?step:null;
  U.guideMoved=true;
  save();
}
async function toggleFullscreen() {
  try {
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
    render();
  }catch{notice(T.fullUnavailable);}
}
function doGoal() {
  const index=S.player.milestones.findIndex(v=>!v);
  if(index<0) return;
  if(index===0||index===4||(index===2 && DB.sector.mode==='assembly' && !S.player.milestones[4])){
    U.site=index===0?'office':'works';Harbor.focus(U.site);nav('site');return;
  }
  if(!S.player.catalog.length && (index===1||index===2)) {nav('design');return;}
  if(index===1||index===3) U.tab=index===1?'raw':'products';
  nav(T.goalNav[index]);
}
async function downloadGame(){
  try{
    const doc=document.implementation.createHTMLDocument(T.title);
    doc.documentElement.lang=document.documentElement.lang;
    doc.head.innerHTML=document.head.innerHTML;
    const link=doc.querySelector('link[rel=stylesheet]');
    async function source(url){const r=await fetch(url);if(!r.ok)throw Error();return r.text();}
    if(link){
      const style=doc.createElement('style');style.textContent=await source(new URL(link.getAttribute('href'),document.baseURI));link.replaceWith(style);
    }
    doc.body.innerHTML='<div id="app"></div><div id="toast" role="status" aria-live="polite"></div>';
    const scripts=await Promise.all([...document.scripts].map(async el=>el.src?source(el.src):el.textContent));
    for(const code of scripts){const el=doc.createElement('script');el.textContent=code.replace(/<\/script/gi,'<\\/script');doc.body.append(el);}
    const url=URL.createObjectURL(new Blob(['<!doctype html>\n',doc.documentElement.outerHTML],{type:'text/html;charset=utf-8'})),a=document.createElement('a');
    a.href=url;a.download=T.downloadName;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }catch{notice(T.downloadFail);}
}
function formatLoanAmount(input) {
  const digits=value=>value.replace(/[^0-9]/g,'');
  if(/[^0-9,\s]/.test(input.value)){
    input.value=U.loanAmount||'';
    return;
  }
  const raw=digits(input.value), canonical=raw.replace(/^0+(?=[0-9])/,'');
  const ahead=Math.max(0,digits(input.value.slice(0,input.selectionStart)).length-(raw.length-canonical.length));
  const formatted=canonical.replace(/\B(?=(\d{3})+(?!\d))/g,',');
  let caret=0, seen=0;
  while(caret<formatted.length && seen<ahead) {
    if(formatted[caret++]!==',') seen++;
  }
  U.loanAmount=formatted;
  if(input.value!==formatted){input.value=formatted;input.setSelectionRange(caret,caret);}
}
root.addEventListener('beforeinput',e=>{
  const input=e.target;
  if(input.name!=='loanAmount' || input.selectionStart!==input.selectionEnd) return;
  const caret=input.selectionStart;
  if(e.inputType==='deleteContentBackward' && input.value[caret-1]===',') input.setSelectionRange(caret-2,caret);
  else if(e.inputType==='deleteContentForward' && input.value[caret]===',') input.setSelectionRange(caret,caret+2);
});
root.addEventListener('input',e=>{
  if(e.target.name==='loanAmount'){formatLoanAmount(e.target);return;}
  if(e.target.name==='monthlyQuantity') (U.monthlyDraft??={})[U.sku]=e.target.value;
  if(e.target.name==='designName')U.design.name=e.target.value;
  if(e.target.name==='designRatio'){
    const r=DB.development;
    U.design.margin=e.target.value===''?NaN:U.priceBasis==='costRatio'?r.percent-e.target.valueAsNumber:e.target.valueAsNumber;
    document.getElementById('design-numbers').innerHTML=designNumbers(U.design);
  }
  if(e.target.name==='companyName'){draft.name=e.target.value;e.target.setCustomValidity('');}
});
root.addEventListener('submit',e=>{
  if(e.target.id==='monthly-form'){
    e.preventDefault();
    try{
      setMonthlyPlan(S,U.sku,e.target.elements.monthlyQuantity.valueAsNumber);
      if(U.monthlyDraft) delete U.monthlyDraft[U.sku];
      save();render();notice(T.monthlySaved);
    }catch(err){notice(err.message);}
    return;
  }
  if(e.target.id==='loan-form'){
    e.preventDefault();
    const borrow=e.submitter?.value!=='repay';
    const amount=Number(e.target.elements.loanAmount.value.replaceAll(',',''));
    try{
      bank(S,borrow,amount);
      U.loanAmount='';save();render();notice(borrow?T.borrow:T.repay);
    }catch(err){notice(err.message);}
    return;
  }
  if(e.target.id==='design-form'){
    e.preventDefault();
    try{
      if(S.over)fail('insolvent');
      const id=registerDesign(S,U.design);
      U.sku=id;U.product=id;U.design=defaultDesign();save();nav('production');render();notice(T.prototypeStarted);
    }catch(err){notice(err.message);}
    return;
  }
  if(e.target.id!=='found-form')return;
  e.preventDefault();
  const name=draft.name.trim(),field=e.target.elements.companyName;
  if(!name){field.setCustomValidity(T.setupValidation);field.reportValidity();return;}
  if(S && !confirm(T.resetConfirm))return;
  const settings={...draft,name};
  S=newGame(Date.now()>>>0,settings);founding=false;stopClock();clockFraction=0;
  Object.assign(U,{monthlyDraft:{},design:null,priceBasis:'targetMargin',node:null,loanAmount:'',windowPositions:{},batch:DB.operations.batch[0],exportQty:DB.trade.lots[0],qty:DB.trade.lots[0],resaleQty:DB.trade.lots[0],contractQty:DB.operations.batch[0],route:'road',raw:DB.raw[0],product:null,sku:null,material:DB.raw[0],site:'office',tab:'raw',speed:0});
  Harbor.focus('office');nav(null);save();render();
});
root.addEventListener('change',e=>{
  if(founding){
    if(['sector','region','funding','climate'].includes(e.target.name)){
      draft[e.target.name]=e.target.value;
      if(e.target.name==='sector'){render();root.querySelector('input[name="sector"]:checked')?.focus({preventScroll:true});}
      if(e.target.name==='region'){render();root.querySelector('select[name="region"]')?.focus({preventScroll:true});}
    }
    return;
  }
  const tech=e.target.dataset.tech;
  if(tech){
    U.design.techs=e.target.checked?[...U.design.techs,tech]:U.design.techs.filter(id=>id!==tech);
    render();return;
  }
  const key=e.target.dataset.field;if(!key)return;
  if(['family','subtype','tier','finish','priceBasis'].includes(key)){
    if(key==='priceBasis')U.priceBasis=e.target.value;
    else {
      U.design[key]=key==='subtype'?Number(e.target.value):e.target.value;
      if(key==='family')U.design.subtype=0;
    }
    render();return;
  }
  if(key==='channel'){
    if(!S.over){S.player.channel=Number(e.target.value);save();}
    render();return;
  }
  if(key==='rate'||key==='retailShare') {
    if(S.over){render();return;}
    const policy=key==='rate'?S.player.quotes:(S.player.retailShare??={});
    policy[U.product]=Number(e.target.value);save();
  } else if(['target','ceiling','priority'].includes(key)){
    try {
      requireOffice(S);
      if(S.over)fail('insolvent');
      const rule=(S.player.reorder??={})[U.material]??={target:0,ceiling:DB.planning.initialCeiling,priority:DB.planning.routes[0]};
      rule[key]=key==='priority'?e.target.value:Number(e.target.value);
      save();
    }catch(err){notice(err.message);}
  } else if(key==='site'){U.site=e.target.value;Harbor.focus(U.site);}
  else U[key]=['route','buyer','material'].includes(key)?e.target.value:Number(e.target.value);
  render();
});
function queueManualProduction() {
  const p=S.player,k=U.sku,qty=U.batch;
  if(p.unlocked.includes(k) && missingFor(S,k,qty) && (DB.sector.mode!=='assembly'||p.milestones[4])){
    p.materialRequest={k,qty};save();render();fail('missionIssue');
  }
  enqueue(S,p,k,qty);
}
root.addEventListener('click',e=>{
  const button=e.target.closest('button[data-act]');if(!button)return;
  const action=button.dataset.act,id=button.dataset.id,p=S?.player;
  try{
    const commands={
      project:()=>startProject(S,id),acquire:()=>acquire(S,id),build:()=>improve(S,'build'),lines:()=>improve(S,'lines'),docks:()=>improve(S,'docks'),
      contract:()=>contract(S,U.product,U.buyer,U.contractQty),resell:()=>resell(S,U.raw,U.resaleQty),order:()=>purchase(S,p,U.raw,U.route,U.qty),make:()=>queueManualProduction(),
      export:()=>shipExport(S,p,U.product,U.exportQty)
    };
    if(commands[action]){
      if(S.over)fail('insolvent');commands[action]();save();
      const msg={project:'researchStarted',contract:'contractBtn',resell:'buyback',order:'purchased',make:'queue',export:'exportBtn',acquire:id==='office'?'leased':'acquired',build:'builtNews',lines:'upgrade',docks:'upgrade'};
      notice(T[msg[action]]);
    } else switch(action){
      case 'nav':if(U.page===id){closeWindow();return;}nav(id);break;
      case 'closeWindow':closeWindow();return;
      case 'treeNode':U.node=id;break;
      case 'guideStart':if(currentGuide()) updateGuide(null);else updateGuide(0);break;
      case 'guideSkip':updateGuide(null);break;
      case 'guideBack':updateGuide(S.guideStep-1);break;
      case 'guideNext':updateGuide(S.guideStep+1);break;
      case 'guideOpen':openGuideTarget();break;
      case 'fullscreen':void toggleFullscreen();return;
      case 'siteList':nav('site');break;
      case 'clock':toggleClock();break;
      case 'speed':{const running=timer!==null;stopClock();U.speed=(U.speed+1)%DB.calendar.speeds.length;if(running) runClock();break;}
      case 'next':tick();return;
      case 'save':save(true);return;
      case 'download':void downloadGame();return;
      case 'reset':stopClock();draft=foundingDefaults();founding=true;Harbor.focus('office');break;
      case 'cancelSetup':founding=false;break;
      case 'focus':U.site='office';Harbor.focus('office');nav('site');break;
      case 'zoomIn':Harbor.zoom(1);return;
      case 'zoomOut':Harbor.zoom(-1);return;
      case 'good':U.tab=DB.raw.includes(id)?'raw':'products';U[U.tab==='raw'?'raw':'product']=id;nav('market');break;
      case 'marketTab':U.tab=id;break;
      case 'buyMaterial':U.raw=id;U.tab='raw';nav('market');break;
      case 'recommendMargin':U.design.margin=suggestMargin(S,U.design);notice(T.forecastUsed);break;
      case 'designedSku':U.sku=id;nav('production');break;
      case 'sku':U.sku=id;break;
      case 'firm':U.firm=id;nav('firms');break;
      case 'firmMap':U.site=DB.sites.find(a=>a.firm===U.firm).id;Harbor.focus(U.site);nav('site');break;
      case 'goal':doGoal();break;
      case 'missionGo':openObjective();break;
    }
    render();
  }catch(err){notice(err.message);}
});
document.addEventListener('keydown',e=>{
  if(!founding && !e.defaultPrevented && !e.isComposing && !e.ctrlKey && !e.altKey && !e.metaKey &&
    (e.code==='Space' || e.key===' ') &&
    !e.target.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"]),button:focus-visible')){
    e.preventDefault();
    if(!e.repeat){
      try{toggleClock();render();}
      catch(err){notice(err.message);}
    }
    return;
  }
  if(e.key==='Escape' && !founding && U.page){e.preventDefault();closeWindow();}
});
window.addEventListener('resize',()=>{if(!founding && U.page && U.windowPositions?.[U.page] && !windowDrag) render();});
document.addEventListener('fullscreenchange',()=>{if(!founding) render();});
document.addEventListener('visibilitychange',()=>{if(document.hidden && timer){stopClock();save();render();}});
render();
