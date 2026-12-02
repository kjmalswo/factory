'use strict';

function productSteps() {
  const digital=studioWork(), dining=DB.sector.mode==='service';
  return [
    {id:'design', icon:'design', title:T.workDesign, hint:T.workDesignHint},
    {id:'inputs', icon:'box', title:digital?T.workInputStudio:T.workInputs, hint:T.workInputsHint},
    {id:'build', icon:'production', title:digital?T.workBuildStudio:dining?T.workDiningBuild:T.workBuild, hint:T.workBuildHint},
    {id:'sales', icon:'market', title:digital?T.workSalesStudio:T.workSales, hint:T.workSalesHint}
  ];
}
function productProgress(k) {
  if(!k || !S.player.catalog.includes(k)) return {step:'design',status:T.workDesignNew};
  const p=S.player, stock=p.stock[k]||0, sold=p.sales?.[k]?.qty||0, jobs=p.jobs.filter(job=>job.k===k);
  const ready=p.unlocked.includes(k), built=DB.sector.mode!=='assembly'||p.milestones[4];
  const nextQty=nextMonthlyBatch(S,k,true);
  const qty=U.prep?.[k]??plannedQuantity(k);
  const resources=qtyValid(Number(qty),batchLimit(k))?materialNeeds(S,k,Number(qty)):[];
  const missing=resources.some(item=>item.have<item.need);
  const short=resources.some(item=>item.have+pendingInput(S,p,item.id)<item.need);
  const finalStock=stock>0||p.releases?.[k];

  if(finalStock && (!retailActive(p,k)||!sold)) return {step:'sales',status:retailActive(p,k)?T.workRetailOn:T.workRetailOff};
  if(!built) return {step:'build',status:T.workAssembly};
  if(!jobs.length && short && (!sold || nextQty || p.materialRequest?.k===k)) return {step:'inputs',status:T.missionIssue};
  if(!ready) return {step:'build',status:T.workPrototypeActive};
  if(jobs.length) return {step:'build',status:T.workStageInProgress};
  if(missing && (nextQty||!sold)) return {step:'inputs',status:T.workWaitingDelivery};
  if(!sold) return {step:'build',status:T.workStageReady};
  return {step:'sales',status:T.workSalesRecorded};
}

function productSelector(k,step) {
  const catalog=S.player.catalog;
  if(!catalog.length) return '';
  return '<div class="product-picker">'+select('activeSku',T.sku,options(catalog,k,id=>esc(DB.goods[id].name)))+
    (step==='design'?'':workLink('design',T.workDesignNew,'subtle'))+'</div>';
}
function productionView() {
  const p=S.player, k=p.catalog.includes(U.sku)?U.sku:p.catalog[0];
  const progress=productProgress(k), step=k?(U.productStep||progress.step):'design';
  const timeline=productSteps().map(stage=>{
    const active=step===stage.id;
    const disabled=!k&&stage.id!=='design';
    const label=icon(stage.icon,18)+'<span><strong>'+stage.title+'</strong><small>'+stage.hint+'</small></span>';
    return btn('workStep',label,'work-step'+(active?' selected':''),
      'data-id="'+stage.id+'"'+(active?' aria-current="step"':'')+disabledWhen(disabled));
  }).join('');
  const view={design:designView,inputs:productInputs,build:productBuild,sales:productSales}[step];
  return '<div class="product-workspace">'+productSelector(k,step)+'<nav class="work-timeline" aria-label="'+T.productWorkspace+'">'+timeline+'</nav>'+
    (k?'<p class="work-current">'+T.workPlanStart+' · <strong>'+progress.status+'</strong></p>':'')+view(k)+'</div>';
}

function buildQuantity(k) { return U.buildQuantities?.[k]??prepQuantity(k); }
function productQueue(k) {
  const p=S.player, all=p.jobs;
  let ahead=0;
  const cards=[];
  for(const job of all){
    const g=DB.goods[job.k], remaining=job.qty*g.work-job.progress;
    if(job.k===k){
      const total=(job.initialQty||job.qty)*g.work;
      const fraction=clamp(1-remaining/total,0,1);
      const est=Math.ceil((ahead+remaining)/Math.max(facility(S).work,1));
      cards.push('<article class="work-queue-card"><header><strong>'+productionStage(job)+'</strong>'+tag(pcs(job.qty),'amber')+'</header>'+
        '<progress max="1" value="'+fraction+'" aria-label="'+T.workStageInProgress+'"></progress>'+
        row(T.workRemaining,remaining.toFixed(1))+row(T.workEstDays,est+' '+T.dayUnit)+'</article>');
    }
    ahead+=remaining;
  }
  return cards.join('');
}
function buildReview(k) {
  const p=S.player,g=DB.goods[k], qty=Number(buildQuantity(k));
  const issue=queueIssue(S,p,k,qty);
  const safeQty=qtyValid(qty,batchLimit(k));
  if(!safeQty) return workNotice(T.workInvalidQty,'warning');
  const requirements=materialNeeds(S,k,qty);
  const missing=requirements.some(item=>item.have<item.need);
  const ready=issue===null&&!S.over;
  const action=issue==='missing'?workLink('inputs',T.workInputReview,'primary'):
    workPrimary('make',studioWork()?T.workStudioStart:T.workProductionStart,disabledWhen(!ready));
  return '<div class="work-metrics">'+workMetric(T.workBuildCost,won(g.conversion*qty))+workMetric(T.workRemaining,(g.work*qty).toFixed(1))+'</div>'+
    (missing?'<div class="material-alert" role="status"><strong>'+T.missionIssue+'</strong>'+materialList(requirements)+'</div>':'')+
    (issue&&issue!=='missing'?workNotice(T[issue],'warning'):'')+action;
}
function productBuild(k) {
  const p=S.player,g=DB.goods[k],design=S.designs?.[k],ready=p.unlocked.includes(k),digital=studioWork();
  const jobs=productQueue(k), cap=facility(S), mode=DB.sector.mode;
  let header,action;
  if(!ready){
    const start=design?.startedDay??Math.max(1,(design?.readyDay||S.day)-prototypeDays(g,design||{techs:[]}));
    const due=design?.readyDay||S.day;
    const fraction=clamp((S.day-start)/Math.max(1,due-start),0,1);
    header='<div class="work-metrics">'+workMetric(T.workDevelopmentStart,workDate(start))+workMetric(T.workDevelopmentFinish,workDate(due))+
      workMetric(T.daysLeft,Math.max(0,due-S.day)+' '+T.dayUnit)+'</div>'+
      '<progress class="work-progress" max="1" value="'+fraction+'" aria-label="'+T.workPrototypeActive+'"></progress>';
    action='<p>'+T.workPrototypeHelp+'</p><div class="work-buttons">'+workLink('inputs',T.workInputReview)+workAdvance()+'</div>';
  } else if(mode==='assembly'&&!p.milestones[4]){
    header=workNotice(T.capacityNeed,'warning');
    action=btn('workFacility',T.workAssembly,'primary','data-work-primary data-id="works"');
  } else if(digital&&p.releases?.[k]){
    header=workNotice(T.released);
    action=workLink('sales',T.workStudioLaunch,'primary');
  } else {
    header='<div class="work-metrics">'+workMetric(T.workWorkPerDay,cap.work.toFixed(1))+workMetric(T.workQueueAhead,workLeft(p).toFixed(1))+
      workMetric(T.workSalesStock,pcs(p.stock[k]))+'</div>';
    const continueWork=p.stock[k]?workLink('sales',T.workOpenSales,'primary'):jobs?workAdvance():'';
    const queueNew='<p>'+T.workProductionHelp+'</p><div class="work-controls">'+
      workNumber('buildQuantity',T.workProductionQty,buildQuantity(k),batchLimit(k))+'</div>'+
      '<div id="build-review" class="work-action-box">'+buildReview(k)+'</div>';
    action=(continueWork?'<div class="work-buttons">'+continueWork+'</div>':'')+
      (digital&&jobs?'':jobs?'<details class="work-details" data-keep-open="extra-production"><summary>'+T.singleBatch+'</summary>'+
        queueNew+'</details>':queueNew);
  }
  const work=(ready&&mode==='assembly'&&!p.milestones[4]?T.workAssembly:
    !ready?T.workPrototypeActive:digital&&p.releases?.[k]?T.released:T.workProductionStart);
  const storageIssue=jobs&&cap.storage<=occupied(S,p)&&!digital?workNotice(T.workWaitingForSpace,'warning'):'';
  const status=jobs?panel(T.queue,storageIssue+jobs):'';
  const max=digital?1:DB.planning.monthlyLimit;
  const schedule='<details class="work-details" data-keep-open="monthly"><summary>'+T.monthly+' · '+pcs(monthlyQueued(S,k))+
    ' / '+pcs(p.plans[k]?.qty||0)+'</summary><p>'+(digital?T.monthlyDigital:T.workPlanExplain)+'</p>'+
    '<form id="monthly-form" class="monthly-form"><label for="monthly-quantity">'+T.monthlyQuantity+'</label>'+
    '<input id="monthly-quantity" name="monthlyQuantity" type="number" min="0" max="'+max+'" value="'+
    esc(U.monthlyDraft?.[k]??p.plans[k]?.qty??0)+'" required><button type="submit" class="primary">'+T.workPlanQty+'</button></form></details>';
  return panel(esc(g.name)+' · '+work,header+action)+status+
    (digital&&p.releases?.[k]?'':schedule)+
    '<details class="work-details" data-keep-open="product-specs"><summary>'+T.workAdvanced+'</summary>'+
    (workflow()?row(T.workflowText,workflow().stages.join(' → ')):'')+(design?designSummary(design):'')+'</details>';
}

function retailName() {
  if(studioWork()) return T.workDigitalRetail;
  return DB.sector.mode==='service'?T.workDiningRetail:T.workRetail;
}
function saleTabs(mode) {
  const available=[['retail',retailName()]];
  if(DB.sector.mode!=='service') available.push(['wholesale',T.workWholesale],['export',T.workExport]);
  return '<div class="tabs sales-tabs">'+available.map(([id,label])=>btn('saleMode',label,id===mode?'active':'',
    'data-id="'+id+'" aria-pressed="'+(id===mode)+'"')).join('')+'</div>';
}
function saleAmount(k,mode) { return U.saleAmounts?.[k]?.[mode]??1; }
function wholesaleBuyers(k) {
  return DB.ai.firms.filter(f=>!f.raw).map(f=>({id:f.id,...contractQuote(S,k,f.id)}))
    .sort((a,b)=>Number(b.limit>0)-Number(a.limit>0)||b.unit-a.unit||b.limit-a.limit);
}
function saleBuyer(k) { return U.saleBuyers?.[k]||wholesaleBuyers(k)[0].id; }
function saleLimit(k,mode) {
  return Math.min(S.player.stock[k],mode==='export'?exportLimit(S,k):contractQuote(S,k,saleBuyer(k)).limit);
}
function shipmentQueue(k) {
  const sent=S.cargos.filter(c=>c.owner==='player'&&c.k===k&&['loading','export'].includes(c.route));
  if(!sent.length) return '';
  return panel(T.workPendingShip,sent.map(c=>row(pcs(c.qty)+' · '+won(c.qty*c.receivable),
    c.route==='loading'?T.loading:workDate(c.due))).join('')+workAdvance());
}
function saleReview(k,mode) {
  const p=S.player,qty=Number(saleAmount(k,mode)), limit=saleLimit(k,mode);
  const abroad=mode==='export',unit=abroad?exportQuote(S,k):contractQuote(S,k,saleBuyer(k)).unit;
  const valid=qtyValid(qty,limit);
  const confirm=workPrimary(abroad?'export':'contract',abroad?T.workSendExport:T.workSendWholesale,disabledWhen(!valid||S.over));
  return '<div class="work-metrics">'+workMetric(T.listPrice,won(unit))+workMetric(T.workOrderMax,pcs(limit))+
    workMetric(abroad?T.workSettleAfter:T.workSettleNow,valid?won(unit*qty):'—')+'</div>'+
    (abroad?row(T.workEarliestSettlement,workDate(S.day+1+(studioWork()?0:DB.trade.exportDays))):'')+
    (valid?row(T.workMarginPerUnit,won(unit-p.basis[k])):'')+
    (!limit?workNotice(p.stock[k]?T.workNoSalesBuyer:T.workSalesEmpty,'warning'):!valid?workNotice(T.workInvalidQty,'warning'):'')+confirm;
}
function directSale(k,mode) {
  const p=S.player, limit=saleLimit(k,mode);
  const customer=mode==='wholesale'?select('saleBuyer',T.buyer,options(wholesaleBuyers(k).map(b=>b.id),
    saleBuyer(k),id=>esc(firmName(id)))):'<p>'+T.exportHelp+'</p>';
  return customer+'<div class="work-controls">'+workNumber('saleQuantity',T.workSaleQty,saleAmount(k,mode),limit)+
    (limit?btn('saleMax',T.workOrderMax+' · '+pcs(limit),'text-link'):'')+'</div><div id="sale-review">'+saleReview(k,mode)+'</div>'+
    (!p.stock[k]?workLink('build',T.workBuild):'');
}
function retailEstimate(k) {
  const p=S.player, channel=channelFor(p), price=Number(U.priceDraft?.[k]??askingPrice(S,p,k));
  if(!Number.isSafeInteger(price)||price<1) return workNotice(T.workPriceInvalid,'warning');
  const net=Math.round(price*(1-channel.fee));
  const cost=p.stock[k]||p.releases?.[k]?p.basis[k]:unitRecipe(S,k);
  return '<div class="work-metrics">'+workMetric(T.listPrice,won(price))+workMetric(T.workNetPerUnit,won(net))+
    workMetric(T.workMarginPerUnit,won(net-cost))+'</div>';
}
function retailSales(k) {
  const p=S.player, channel=channelFor(p), open=retailActive(p,k), inStock=p.stock[k]>0;
  const dining=DB.sector.mode==='service', digital=studioWork();
  const list=digital?T.workStudioListing:dining?T.workDiningList:T.workList;
  const method=p.fixedPrices?.[k]!=null?T.workFixedPrice:T.workMarketLinkedPrice;
  const controls=select('channel',T.retailChannel,options(DB.channels.map((_,i)=>i),p.channel??0,i=>DB.channels[i].name))+
    '<p>'+T.workCompanyChannel+'</p>';
  const detail='<details class="work-details" data-keep-open="retail"><summary>'+T.workAdvanced+'</summary>'+
    row(T.channelFee,(channel.fee*DB.development.percent).toFixed(1)+'%')+row(T.channelLimit,pcs(channelCapacity(p)))+
    row(T.workMarketBenchmark,won(marketPrice(S,k)))+row(T.workForecastDemand,pcs(demandFor(S,k)))+
    select('rate',T.pricePolicy,options(DB.market.priceWeights,p.quotes[k],v=>Math.round(v*DB.development.percent)+'%'))+
    '<p>'+T.workRateHelp+'</p>'+btn('marketLinkedPrice',T.workApplyMarketPrice,'subtle',disabledWhen(S.over))+
    (dining?'':select('retailShare',T.shareTitle,options(DB.operations.retailShares,p.retailShare?.[k]??1,
      value=>T.shareLabels[DB.operations.retailShares.indexOf(value)])))+'</details>';
  const listNow=inStock&&!open;
  const type=listNow?'list':'price';
  const action=listNow?list:T.workSetPrice;
  const draft=U.priceDraft?.[k]??askingPrice(S,p,k);
  const priceForm='<form id="retail-price-form"><div class="work-controls">'+
    workNumber('listPrice',T.workEnterPrice,draft,Number.MAX_SAFE_INTEGER)+
    '<button class="primary" type="submit" name="retailAction" value="'+type+'" '+(listNow?'data-work-primary':'')+
    disabledWhen(S.over)+'>'+action+icon('arrow',15)+'</button></div></form>';
  const next=open?'<div class="work-buttons">'+(inStock||dining?workAdvance():workLink('build',T.workBuild,'primary'))+
    btn('unlistProduct',T.workUnlist,'subtle',disabledWhen(S.over))+'</div>':
    inStock?'':workLink('build',T.workBuild,'primary');
  return '<p>'+(digital?T.workDigitalRetailHelp:dining?T.workDiningRetailHelp:T.workRetailHelp)+'</p>'+controls+
    row(T.status,tag(open?T.workRetailOn:T.workRetailOff,open?'green':'amber'))+
    row(T.workPriceMode,method+' · '+won(askingPrice(S,p,k)))+priceForm+'<div id="retail-estimate">'+retailEstimate(k)+'</div>'+detail+
    (dining?workNotice(T.workDiningWarning,'warning'):'')+(inStock?'':workNotice(T.workSalesEmpty))+next;
}
function productSales(k) {
  const p=S.player, g=DB.goods[k], record=p.sales?.[k], last=record?.last;
  const mode=DB.sector.mode==='service'?'retail':U.saleMode||'retail';
  const stockLabel=studioWork()?T.workDigitalStock:DB.sector.mode==='service'?T.workDiningStock:T.workSalesStock;
  const summary='<div class="work-metrics">'+workMetric(stockLabel,pcs(p.stock[k]))+
    workMetric(T.workSalesCount,record?pcs(record.qty):'—')+workMetric(T.workSalesProceeds,record?won(record.proceeds):'—')+'</div>';
  const labels={retail:retailName(),export:T.workExport,wholesale:T.workWholesale};
  const receipt=last?'<div class="work-receipt"><strong>'+icon('check',16)+T.workLatestSale+'</strong>'+
    row(workDate(last.day)+' · '+labels[last.channel],pcs(last.qty)+' · '+won(last.proceeds))+'</div>':workNotice(T.workNoSale);
  if(!p.unlocked.includes(k)){
    return panel(esc(g.name),summary+workNotice(T.prototypeMarket)+workLink('build',T.workBuild,'primary'));
  }
  return panel(esc(g.name),summary+receipt+'<p>'+T.workSaleRecordHelp+'</p>')+saleTabs(mode)+
    panel(labels[mode],mode==='retail'?retailSales(k):directSale(k,mode))+shipmentQueue(k);
}
