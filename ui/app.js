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
const U={page:null,site:'office',material:DB.raw[0],resaleQty:DB.trade.lots[0],
  raw:DB.raw[0],sku:S?.player.catalog[0],route:'road',qty:1,firm:DB.ai.firms[0].id,speed:0};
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
function showWindow(id) {
  U.focusWindow=U.page!==id;
  U.page=id;
}
function showProduct(step,k=U.sku) {
  U.sku=S.player.catalog.includes(k)?k:S.player.catalog[0];
  U.productStep=step||productProgress(U.sku).step;
  if(U.productStep==='design') stopClock();
  showWindow('production');
}
function nav(id) {
  if(id==='design'||id==='production'){
    showProduct(id==='design'?'design':null);
    return;
  }
  showWindow(id);
}
function showRaw(k,qty=1) {
  if(!DB.raw.includes(k)) return;
  U.raw=k;U.qty=qty;U.route=Object.keys(DB.trade.routes)[0];
  nav('market');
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
  const field=e.target.name, value=e.target.value;
  if(field==='orderQuantity'){
    U.qty=value;document.getElementById('raw-quote-details').innerHTML=rawQuoteDetails(U.raw);
  }
  if(field==='prepQuantity'){
    (U.prep??={})[U.sku]=value;
    document.getElementById('procurement-review').innerHTML=procurementReview(U.sku);
  }
  if(field==='buildQuantity'){
    (U.buildQuantities??={})[U.sku]=value;
    document.getElementById('build-review').innerHTML=buildReview(U.sku);
  }
  if(field==='saleQuantity'){
    const choices=(U.saleAmounts??={})[U.sku]??={};
    choices[U.saleMode]=value;
    document.getElementById('sale-review').innerHTML=saleReview(U.sku,U.saleMode);
  }
  if(['orderQuantity','prepQuantity','buildQuantity','saleQuantity'].includes(field)) markObjective(nextObjective());
  if(field==='listPrice'){
    (U.priceDraft??={})[U.sku]=value;
    document.getElementById('retail-estimate').innerHTML=retailEstimate(U.sku);
  }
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
  if(e.target.id==='retail-price-form'){
    e.preventDefault();
    try{
      const willList=e.submitter?.value==='list';
      setRetailPrice(S,U.sku,e.target.elements.listPrice.valueAsNumber);
      if(willList) setRetailListing(S,U.sku,true);
      if(U.priceDraft) delete U.priceDraft[U.sku];
      save();render();notice(willList?(studioWork()?T.workStudioListed:T.workListed):T.workPriceSaved);
    }catch(err){notice(err.message);}
    return;
  }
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
      U.design=defaultDesign();showProduct('inputs',id);save();render();notice(T.prototypeStarted);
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
  Object.assign(U,{monthlyDraft:{},design:null,priceBasis:'targetMargin',node:null,loanAmount:'',windowPositions:{},
    qty:1,resaleQty:DB.trade.lots[0],route:Object.keys(DB.trade.routes)[0],raw:DB.raw[0],sku:null,material:DB.raw[0],
    site:'office',speed:0,prep:{},procurementPriority:{},buildQuantities:{},saleMode:'retail',saleAmounts:{},saleBuyers:{},
    productStep:null,purchaseReceipt:null,priceDraft:{}});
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
  if(key==='activeSku'){
    showProduct(null,e.target.value);render();return;
  }
  if(key==='procurementPriority'){
    (U.procurementPriority??={})[U.sku]=e.target.value;render();return;
  }
  if(key==='saleBuyer'){
    (U.saleBuyers??={})[U.sku]=e.target.value;render();return;
  }
  if(key==='channel'){
    if(!S.over){S.player.channel=Number(e.target.value);save();}
    render();return;
  }
  if(key==='rate'||key==='retailShare') {
    if(S.over){render();return;}
    const policy=key==='rate'?S.player.quotes:(S.player.retailShare??={});
    policy[U.sku]=Number(e.target.value);save();
  } else if(['target','ceiling','priority'].includes(key)){
    try {
      requireOffice(S);
      if(S.over)fail('insolvent');
      const rule=(S.player.reorder??={})[U.material]??={target:0,ceiling:DB.planning.initialCeiling,priority:DB.planning.routes[0]};
      rule[key]=key==='priority'?e.target.value:Number(e.target.value);
      save();
    }catch(err){notice(err.message);}
  } else if(key==='site'){U.site=e.target.value;Harbor.focus(U.site);}
  else U[key]=key==='material'?e.target.value:Number(e.target.value);
  render();
});
function queueManualProduction() {
  const p=S.player,k=U.sku,qty=Number(buildQuantity(k));
  if(queueIssue(S,p,k,qty)==='missing'){
    p.materialRequest={k,qty};
    (U.prep??={})[k]=qty;showProduct('inputs',k);save();render();fail('missionIssue');
  }
  enqueue(S,p,k,qty);
}
function orderMaterials() {
  const k=U.sku, plan=placeProcurement(S,k,Number(prepQuantity(k)),prepPriority(k));
  U.purchaseReceipt={scope:k,day:S.day,orders:plan.orders};
}
function orderSingle() {
  const q=purchase(S,S.player,U.raw,U.route,Number(U.qty));
  U.purchaseReceipt={scope:U.raw,day:S.day,orders:[q]};
}
root.addEventListener('click',e=>{
  const button=e.target.closest('button[data-act]');if(!button)return;
  const action=button.dataset.act,id=button.dataset.id,p=S?.player;
  try{
    const commands={
      project:()=>startProject(S,id),acquire:()=>acquire(S,id),build:()=>improve(S,'build'),lines:()=>improve(S,'lines'),docks:()=>improve(S,'docks'),
      contract:()=>contract(S,U.sku,saleBuyer(U.sku),Number(saleAmount(U.sku,'wholesale'))),
      resell:()=>resell(S,U.raw,U.resaleQty),order:orderSingle,bundleOrder:orderMaterials,make:queueManualProduction,
      export:()=>shipExport(S,p,U.sku,Number(saleAmount(U.sku,'export'))),
      marketLinkedPrice:()=>{
        setRetailPrice(S,U.sku,null);
        if(U.priceDraft) delete U.priceDraft[U.sku];
      },
      unlistProduct:()=>setRetailListing(S,U.sku,false)
    };
    if(commands[action]){
      if(S.over)fail('insolvent');
      commands[action]();
      if(['order','bundleOrder','contract','export'].includes(action)) U.scrollWorkflow=true;
      save();
      const msg={project:'researchStarted',contract:'workSentWholesale',resell:'buyback',
        order:studioWork()?'workStudioOrdered':'workOrdered',bundleOrder:studioWork()?'workStudioOrdered':'workOrdered',
        make:'workProductionQueued',export:'workSentExport',marketLinkedPrice:'workPriceSaved',
        unlistProduct:'workUnlisted',acquire:id==='office'?'leased':'acquired',build:'builtNews',lines:'upgrade',docks:'upgrade'};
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
      case 'good':showRaw(id);break;
      case 'workFacility':U.site=id;Harbor.focus(id);nav('site');break;
      case 'workStep':
        if(id==='inputs' && U.page==='production' && U.productStep==='build'){
          const qty=Number(buildQuantity(U.sku));
          if(qtyValid(qty,batchLimit(U.sku))){
            (U.prep??={})[U.sku]=qty;
            if(!S.over && missingFor(S,U.sku,qty)){
              p.materialRequest={k:U.sku,qty};save();
            }
          }
        }
        showProduct(id);break;
      case 'workProduct':showProduct('inputs',id);break;
      case 'workRaw':showRaw(id);break;
      case 'rawRoute':U.route=id;break;
      case 'buyMaterial':showRaw(id,Number(button.dataset.qty)||1);break;
      case 'fillShortage':U.qty=Number(button.dataset.qty);break;
      case 'saleMode':U.saleMode=id;break;
      case 'saleMax':{
        const amounts=(U.saleAmounts??={})[U.sku]??={};
        amounts[U.saleMode]=saleLimit(U.sku,U.saleMode);break;
      }
      case 'recommendMargin':U.design.margin=suggestMargin(S,U.design);notice(T.forecastUsed);break;
      case 'firm':U.firm=id;nav('firms');break;
      case 'firmMap':U.site=DB.sites.find(a=>a.firm===U.firm).id;Harbor.focus(U.site);nav('site');break;
      case 'goal':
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
