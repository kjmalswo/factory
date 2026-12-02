'use strict';

const workDate = day => gameDate(day).toISOString().slice(0,10).replaceAll('-','.');
const studioWork = () => DB.sector.mode==='digital';
const officeReady = () => S.player.sites.includes('office');
const qtyValid = (qty,max) => Number.isSafeInteger(qty) && qty>=1 && qty<=max;
const disabledWhen = condition => condition?' disabled':'';
const workMetric = (name,value) => '<div class="work-metric"><span>'+name+'</span><strong>'+value+'</strong></div>';
const workNotice = (message,tone='') => '<p class="work-note '+tone+'">'+message+'</p>';
const workPrimary = (act,label,extra='') => btn(act,label+icon('arrow',15),'primary','data-work-primary '+extra);
const workLink = (step,label,cls='subtle') => btn('workStep',label,cls,'data-id="'+step+'" '+(cls==='primary'?'data-work-primary':''));
const workAdvance = () => workPrimary('next',T.workAdvance,disabledWhen(S.over || !officeReady()));
const workLease = id => btn('workFacility',T.workLease+icon('arrow',15),'primary','data-work-primary data-id="'+id+'"');
const workNumber = (field,label,value,max) =>
  '<label class="work-quantity"><span>'+label+'</span><input type="number" inputmode="numeric" name="'+field+
  '" min="1" max="'+Math.max(1,max)+'" value="'+esc(value)+'"></label>';

function inputOrders(keys) {
  return S.cargos.filter(c=>c.owner===S.player.id && keys.includes(c.k) && DB.raw.includes(c.k))
    .sort((a,b)=>a.due-b.due);
}
function incomingPanel(keys) {
  const virtual=studioWork(), incoming=inputOrders(keys);
  const rows=incoming.map(c=>row(esc(DB.goods[c.k].name)+' · '+pcs(c.qty),
    c.due<=S.day?(virtual?T.workStudioAllocations:T.backlog):workDate(c.due))).join('');
  return panel(virtual?T.workStudioAllocations:T.workIncoming,
    rows || empty(virtual?T.workStudioNoIncoming:T.workIncomingNone));
}
function purchaseReceipt(scope) {
  const receipt=U.purchaseReceipt;
  if(receipt?.scope!==scope) return '';
  const lines=receipt.orders.map(q=>row(esc(DB.goods[q.k].short)+' · '+pcs(q.qty),workDate(receipt.day+q.days))).join('');
  return '<aside class="work-receipt" role="status"><strong>'+icon('check',16)+(studioWork()?T.workStudioOrdered:T.workOrdered)+'</strong>'+
    row(T.workPurchaseReceipt,won(sum(receipt.orders.map(q=>q.total))))+lines+'</aside>';
}
function plannedQuantity(k) {
  const p=S.player, requested=p.materialRequest?.k===k?p.materialRequest.qty:0;
  return Math.min(batchLimit(k),Math.max(1,requested,nextMonthlyBatch(S,k,true)));
}
function prepQuantity(k) { return U.prep?.[k]??plannedQuantity(k); }
function prepPriority(k) { return U.procurementPriority?.[k]??DB.planning.routes.at(-1); }

function procurementReview(k) {
  const qty=Number(prepQuantity(k)), virtual=studioWork();
  if(!qtyValid(qty,batchLimit(k))) return workNotice(T.workInvalidQty,'warning');
  const plan=procurementPlan(S,k,qty,prepPriority(k));
  const card=plan.rows.map(item=>{
    const good=DB.goods[item.id], shortage=item.have<item.need;
    const choices=item.orders.map(q=>
      '<div class="supply-choice"><span>'+esc(firmName(q.seller))+' · '+DB.trade.routes[q.route].name+'</span>'+
      '<strong>'+pcs(q.qty)+' · '+won(q.total)+'</strong>'+
      '<small>'+(virtual?T.workStudioArrives:T.workArrives)+' '+workDate(S.day+q.days)+'</small></div>').join('');
    return '<article class="work-requirement"><header>'+itemLogo(item.id)+'<h3>'+esc(good.name)+'</h3>'+
      tag(shortage?(item.remaining?T.workShort:item.orders.length?T.workOrderable:T.workWaitingDelivery):T.workInputsReady,
        shortage?'amber':'green')+'</header><div class="work-metrics">'+
      workMetric(T.workNeed,pcs(item.need))+workMetric(T.workOnHand,pcs(item.have))+workMetric(T.workIncoming,pcs(item.incoming))+
      '</div>'+choices+(item.remaining?row(virtual?T.workStudioRemaining:T.workShort,pcs(item.remaining)):'')+'</article>';
  }).join('');
  let action;
  if(plan.orders.length){
    const shortage=plan.total>S.player.cash;
    const command=virtual?T.workStudioInputsNow:plan.unfilled?T.workPartOrder:T.workInputsNow;
    action='<div class="work-total"><div>'+workMetric(virtual?T.workStudioOrderTotal:T.workOrderingTotal,won(plan.total))+
      workMetric(T.workCashLeft,won(S.player.cash-plan.total))+'</div>'+
      (officeReady()?workPrimary('bundleOrder',command,disabledWhen(shortage||S.over)):workLease('office'))+'</div>'+
      (shortage?workNotice(T.shortCash,'warning'):'');
  } else if(plan.unfilled){
    action=workNotice(T.workSupplyShort,'warning')+
      btn('workRaw',T.workInputOptions,'subtle','data-id="'+plan.rows.find(item=>item.remaining).id+'"');
  } else if(plan.rows.some(item=>item.have<item.need)){
    action='<div class="work-total">'+workNotice(T.workWaitingDelivery)+workAdvance()+'</div>';
  } else {
    action='<div class="work-total">'+workNotice(T.workInputsReady)+workLink('build',T.workBuild,'primary')+'</div>';
  }
  const unfilled=plan.unfilled&&plan.orders.length?workNotice(T.workSupplyShort,'warning'):'';
  const capacity=plan.warehouseWarning&&!virtual?workNotice(T.workStorageWarning,'warning'):'';
  return '<div class="work-requirements">'+card+'</div>'+unfilled+capacity+action;
}
function productInputs(k) {
  const virtual=studioWork();
  const controls='<div class="work-controls">'+workNumber('prepQuantity',T.workBatchEstimate,prepQuantity(k),batchLimit(k))+
    select('procurementPriority',T.workFindRoute,options(DB.planning.routes,prepPriority(k),v=>v==='cost'?T.workCheap:T.workFast))+'</div>';
  const free=Math.max(0,facility(S).storage-occupied(S,S.player));
  const manual=btn('workRaw',T.workInputOptions, 'text-link','data-id="'+Object.keys(DB.goods[k].bom)[0]+'"');
  return purchaseReceipt(k)+panel(virtual?T.workStudioInputPanel:T.workInputReview,
    '<p>'+T.workBatchHelp+'</p>'+controls+'<div id="procurement-review">'+procurementReview(k)+'</div>'+
    '<p>'+(virtual?T.workStudioDelayHelp:T.workCapacityHelp)+'</p>'+manual)+
    '<div class="two-col">'+incomingPanel(Object.keys(DB.goods[k].bom))+
    panel(T.logistics,row(T.workDockLoad,pcs(facility(S).dock))+row(virtual?T.workStudioWarehouse:T.workFreeSpace,fmt(free)+' '+T.warehouseUnit)+
      navbtn('logistics',T.logistics,'subtle wide'))+'</div>';
}

function rawQuoteDetails(k) {
  const virtual=studioWork(), price=quote(S,k,U.route,1), qty=Number(U.qty);
  const limit=Math.max(0,Math.min(price.stock,price.landed>0?Math.floor(S.player.cash/price.landed):price.stock));
  const valid=qtyValid(qty,limit);
  return row(virtual?T.workStudioArrives:T.workArrives,workDate(S.day+price.days))+
    row(T.workOrderMax,pcs(limit))+row(virtual?T.workStudioOrderTotal:T.workOrderingTotal,
      Number.isSafeInteger(qty)&&qty>0?won(qty*price.landed):'—')+
    (!limit?workNotice(T.workGoodsUnavailable,'warning'):!valid?workNotice(T.workInvalidQty,'warning'):'')+
    (officeReady()?workPrimary('order',T.workApproval,disabledWhen(!valid||S.over)):workLease('office'));
}
function rawMarketView() {
  const p=S.player,k=U.raw,virtual=studioWork(), activeRecipe=DB.goods[U.sku]?.bom;
  const implied=activeRecipe?.[k]?Math.max(0,activeRecipe[k]*plannedQuantity(U.sku)-p.stock[k]-pendingInput(S,p,k)):0;
  const goods=DB.raw.map(id=>btn('good',itemLogo(id)+'<span>'+esc(DB.goods[id].name)+'</span><strong>'+pcs(p.stock[id])+'</strong>',
    id===k?'good active':'good','data-id="'+id+'" aria-pressed="'+(id===k)+'"')).join('');
  const routes=Object.keys(DB.trade.routes).map(id=>{
    const q=quote(S,k,id,1), active=U.route===id;
    return btn('rawRoute','<span><strong>'+DB.trade.routes[id].name+'</strong><small>'+esc(firmName(q.seller))+' · '+workDate(S.day+q.days)+'</small></span>'+
      '<span><strong>'+won(q.landed)+'</strong><small>'+T.stock+' '+pcs(q.stock)+'</small></span>',
      'work-route'+(active?' chosen':''),'data-id="'+id+'" aria-pressed="'+active+'"');
  }).join('');
  const q=quote(S,k,U.route,1);
  const pricing=virtual?row(T.resourceRate,won(q.unit)):row(T.unitPrice,won(q.unit))+row(T.freight,won(q.freight))+row(T.tariff,won(q.tariff));
  const buyback=buybackQuote(S,k);
  const excess=virtual?'':'<details class="work-details" data-keep-open="buyback"><summary>'+T.buyback+'</summary>'+
    row(T.resaleUnit,won(buyback.unit))+row(T.buybackLimit,pcs(buyback.limit))+
    select('resaleQty',T.amount,qtyOptions(DB.trade.lots,U.resaleQty))+btn('resell',T.buyback,'subtle wide')+'</details>';
  const buy='<p>'+(virtual?T.workStudioOrderHelp:T.workOrderHint)+'</p><div class="work-routes">'+routes+'</div>'+pricing+
    '<div class="work-controls">'+workNumber('orderQuantity',T.workManualQty,U.qty,q.stock)+
    (implied?btn('fillShortage',T.workUseShortage+' · '+pcs(implied),'text-link','data-qty="'+implied+'"'):'')+'</div>'+
    '<div id="raw-quote-details" class="raw-order-review">'+rawQuoteDetails(k)+'</div>'+
    '<p>'+(virtual?T.workStudioDelayHelp:T.workCapacityHelp)+'</p>';
  return purchaseReceipt(k)+'<div class="two-col">'+panel(T.rawTab,'<div class="goods-list">'+goods+'</div>'+
    row(T.workOnHand,pcs(p.stock[k]))+row(T.workIncoming,pcs(pendingInput(S,p,k)))+
    (U.sku?workLink('inputs',T.workInputReview,'text-link'):'')+excess) +
    panel(esc(DB.goods[k].name),buy)+'</div>'+incomingPanel([k]);
}
