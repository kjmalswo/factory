'use strict';
const paths={
 design:'M4 20h16 M5 16l2-5L17 2l4 4-10 10-6 1z M14 5l4 4',
 development:'M9 3h6 M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3 M8 15h8',
 settings:'M4 6h16 M4 12h16 M4 18h16 M8 4v4 M15 10v4 M10 16v4',
 help:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M9 9a3 3 0 1 1 4 3c-1 1-1 1-1 2 M12 17h.01',
 close:'M6 6l12 12 M18 6L6 18',
 screen:'M9 3H3v6 M15 3h6v6 M9 21H3v-6 M15 21h6v-6',
 overview:'M3 3h7v7H3z M14 3h7v4h-7z M3 14h7v7H3z M14 11h7v10h-7z',
 map:'M3 5l6-2 6 3 6-3v16l-6 3-6-3-6 2z M9 3v16 M15 6v16',
 market:'M3 18V6 M3 18h18 M6 14l4-5 4 3 6-7 M16 5h4v4',
 production:'M3 20V9l6 3V8l6 3 1-8h3l2 17z M6 16h2 M11 16h2 M16 16h2',
 logistics:'M2 5h12v12H2z M14 10h4l4 4v3h-8 M5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
 finance:'M3 6h16v14H3z M3 6l13-3v3 M14 11h7v5h-7z',
 firms:'M3 21V7h9v14 M12 11h8v10 M1 21h21 M6 10h2 M6 14h2 M15 14h2',
 news:'M3 4h14v15a2 2 0 0 0 4 0V8h-4 M3 4v15a2 2 0 0 0 2 2h14 M6 8h8 M6 12h8 M6 16h5',
 cash:'M3 6h18v13H3z M6 10h1 M17 15h1 M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 goal:'M12 3a9 9 0 1 0 9 9 M12 7a5 5 0 1 0 5 5 M12 12l8-8 M17 3v4h4',
 office:'M5 21V3h13v18 M3 21h18 M8 7h2 M13 7h2 M8 11h2 M13 11h2 M10 21v-5h3v5',
 box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M8 4l9 5',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 6v6l4 2',
 pin:'M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 14 0 M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 focus:'M3 9V4h5 M16 4h5v5 M21 15v5h-5 M8 20H3v-5 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 forward:'M4 6l9 6-9 6z M15 6v12',play:'M7 4l13 8-13 8z',pause:'M7 5v14 M17 5v14',arrow:'M5 12h14 M13 6l6 6-6 6',
 down:'M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5',save:'M3 3h15l3 3v15H3z M7 3v6h10V3 M7 21v-8h10v8',
 reset:'M4 10a8 8 0 1 1 1 8 M4 4v6h6',bars:'M4 20V9 M10 20V4 M16 20v-7 M22 20V7',layers:'M2 8l10-5 10 5-10 5z M2 13l10 5 10-5 M2 18l10 5 10-5',menu:'M3 6h18 M3 12h18 M3 18h18',
 chevron:'M9 5l7 7-7 7',minus:'M5 12h14',plus:'M5 12h14 M12 5v14',check:'M3 12l6 6L21 5',calendar:'M3 6h18v15H3z M3 11h18 M7 3v5 M17 3v5',anchor:'M12 7v14 M4 14c1 8 15 8 16 0 M2 15l2-3 3 2 M17 14l3-2 2 3 M14 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0'
};
const icon=(name,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[name]||paths.box)+'"/></svg>';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=v=>Math.round(v).toLocaleString(T.compactLocale), won=v=>T.currency+fmt(v), pcs=v=>fmt(v)+' '+T.units;
const btn=(action,label,cls='',attr='')=>'<button type="button" data-act="'+action+'" class="'+cls+'" '+attr+'>'+label+'</button>';
const navbtn=(id,label,cls='')=>btn('nav',label,cls,'data-id="'+id+'"');
const ib=(action,key,label,extra='')=>btn(action,icon(key),'icon-btn','aria-label="'+label+'" title="'+label+'" '+extra);
const tag=(txt,cl='')=>'<span class="tag '+cl+'">'+txt+'</span>';
const row=(label,value)=>'<div class="detail-row"><span>'+label+'</span><strong>'+value+'</strong></div>';
const head=(name,en,action='')=>'<div class="panel-head"><div><div class="eyebrow">'+en+'</div><h2>'+name+'</h2></div>'+action+'</div>';
const panel=(name,body)=>'<section class="panel section"><h2>'+name+'</h2>'+body+'</section>';
const empty=msg=>'<p class="empty">'+msg+'</p>';
const options=(arr,val,label=x=>x)=>arr.map(x=>'<option value="'+x+'" '+(String(val)===String(x)?'selected':'')+'>'+label(x)+'</option>').join('');
const select=(id,title,opts)=>'<div class="field"><span id="field-'+id+'">'+title+'</span><select aria-labelledby="field-'+id+'" data-field="'+id+'">'+opts+'</select></div>';
const qtyOptions=(arr,val)=>options(arr,val,pcs);
const tickerChange=k=>{
  const hist=S.market[familyOf(k)].history,prev=hist.at(-2)??hist[0];return (hist.at(-1)/prev-1)*100;
};
function delta(k) {
  const d=tickerChange(k);return '<span class="delta '+(d>0?'up':d<0?'down':'')+'">'+(d>0?'↗ ':d<0?'↘ ':'— ')+Math.abs(d).toFixed(1)+'%</span>';
}
function spark(k) {
  const a=S.market[familyOf(k)].history, low=Math.min(...a),range=Math.max(...a)-low;
  const points=a.length<2?'0,10 54,10':a.map((v,i)=>(i*54/(a.length-1)).toFixed(1)+','+(range?17-14*(v-low)/range:10).toFixed(1)).join(' ');
  return '<svg class="spark" aria-label="'+T.trend+'" viewBox="0 0 54 20"><polyline points="'+points+'" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
}
function itemLogo(k) {
  const pattern={
    wood:['........','...xxxx.','..x...xx','.x...x.x','xxxxx.x.','x...xx..','xxxxx...','........'],
    hardware:['..xxx...','.x...x..','xx.x.xxx','x..x...x','xx...xxx','.x...x..','..xxx...','........'],
    fabric:['........','..xxxxx.','.x...x.x','x...xx.x','x..x.xxx','.xx.x...','..xx....','........'],
    desk:['........','.xxxxxx.','xxxxxxxx','x......x','x.x..x.x','x.x..x.x','x......x','........'],
    chair:['..xxxx..','..x..x..','..xxxx..','..x..x..','.xxxxxx.','.x....x.','.x....x.','.x....x.'],
    sofa:['........','.xxxxxx.','.x.xx.x.','xx....xx','x.xxxx.x','xxxxxxxx','.x....x.','........'],
    grain:['...xx...','..x.xx..','..xx.x..','.x.xx...','..xxx...','.x.xx...','...x....','...x....'],
    pack:['..xxx...','.x...xx.','x.xxxx.x','xx...xxx','x.x...xx','x..xxx.x','.xxx.xx.','....xx..'],
    fruit:['....x...','...x.xx.','.xxxxxx.','xx....xx','xx....xx','.x....x.','..xxxx..','........'],
    snack:['.xxxxxx.','..x..x..','.xxxxxx.','.x....x.','.x.xx.x.','.x....x.','.xxxxxx.','.xxxxxx.'],
    bar:['.....xx.','....xxxx','...xx.xx','..xx.xx.','.xx.xx..','xx.xx...','xxxx....','.xx.....'],
    gift:['.xx..xx.','..xxxx..','xxxxxxxx','x..xx..x','xxxxxxxx','x..xx..x','x..xx..x','xxxxxxxx'],
    chip:['..xxxx..','.xxxxxx.','xx....xx','.x.xx.x.','xx.xx.xx','.x....x.','xxxxxxxx','..xxxx..'],
    board:['xxxxxxx.','x.x...xx','x.xx.x.x','x....x.x','x.xx...x','x.x.xx.x','x......x','xxxxxxxx'],
    case:['..xxxxx.','.x....xx','x....x.x','xxxxx..x','x...x..x','x.x.x.x.','x...xx..','xxxxx...'],
    ram:['........','.x.x.x..','xxxxxxxx','x.xx.xx.','x.xx.xxx','xxxxxxxx','.x.x.x..','........'],
    ssd:['.xxxxxx.','x......x','x.xxxx.x','x.x..x.x','x.xxxx.x','x......x','.xxxxxx.','..x.xx..'],
    pc:['.xxxxxx.','xx....xx','xx.xx.xx','xx....xx','xx.xx.xx','xx....xx','xxxxxxxx','..x..x..']
  }[k];
  if(!pattern) return '<span class="item-icon">'+(DB.raw.includes(k)?icon('box',18):sectorSprite(DB.sector.icon))+'</span>';
  let d='';pattern.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='x')d+='M'+x+' '+y+'h1v1h-1z';}));
  return '<span class="item-icon '+k+'"><svg viewBox="-1 -1 10 10" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="'+d+'"/></svg></span>';
}
function marketTable(keys,link=true) {
  return '<div class="table-wrap"><table><thead><tr>'+[T.item,T.price,T.change,T.trend].map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+keys.map(k=>'<tr><td>'+(link?btn('good',itemLogo(k)+esc(DB.goods[k].name),'item-link','data-id="'+k+'"'):esc(DB.goods[k].name))+'</td><td>'+won(marketPrice(S,k))+'</td><td>'+delta(k)+'</td><td>'+spark(k)+'</td></tr>').join('')+'</tbody></table></div>';
}
function inspector() {
  const a=site(U.site), p=S.player, owned=p.sites.includes(a.id),constructed=a.id==='plot' && p.built;
  const badge=a.firm?T.partner:owned?T.owned:T.available,cl=a.firm?'blue':owned?'green':'amber';
  const data=constructed ? {...a,work:DB.build.work,dock:DB.build.dock,storage:DB.build.storage,daily:a.daily+DB.build.daily} : a;
  let action='';
  if(a.firm) action=btn('firm',T.firmLink+icon('arrow',15),'wide subtle','data-id="'+a.firm+'"');
  else if(!owned) action=btn('acquire',(a.id==='office'?T.leaseBtn:T.buy)+icon('arrow',16),'wide primary','data-id="'+a.id+'"');
  else if(a.id==='plot'&&!constructed) action=btn('build',T.build+' · '+won(DB.build.price),'wide primary');
  else action=navbtn(a.type==='warehouse'||a.type==='terminal'?'logistics':'production',T.go+icon('arrow',15),'wide subtle');
  return '<section class="panel inspector">'+'<div class="preview-grid"><span class="plot-id">'+T.siteIdPrefix+String(DB.sites.indexOf(a)+1).padStart(2,'0')+'</span><canvas id="preview"></canvas>'+tag(badge,cl)+'</div><div class="inspect-body"><label class="facility-select"><select data-field="site" aria-label="'+T.pickSite+'">'+options(DB.sites.map(a=>a.id),a.id,id=>site(id).name)+'</select></label><h3 class="sr-only">'+a.name+'</h3><p class="location">'+icon('pin',13)+a.zone+'</p><p>'+T[a.type+'Desc']+'</p>'+
  (a.firm?row(T.activeProduct,DB.goods[S.firms[a.firm].product].name):row(a.id==='office'?T.lease:T.cost,won(a.price))+row(T.daily,won(data.daily))+row(T.capacity,fmt(data.work)+' '+T.workUnit)+row(T.storage,fmt(data.storage)+' '+T.warehouseUnit))+action+'</div></section>';
}
function mission() {
  const n=S.player.milestones.findIndex(x=>!x), max=T.missionSteps.length;
  return '<section class="panel mission">'+head(T.mission,T.goalTag,'<span class="counter">'+String(n<0?max:n+1).padStart(2,'0')+' / '+String(max).padStart(2,'0')+'</span>')+
    '<div class="mission-body"><div class="steps">'+S.player.milestones.map((v,i)=>'<i class="'+(v?'done':i===n?'current':'')+'"></i>').join('')+'</div><h3>'+icon('goal',18)+(n<0?T.complete:T.missionSteps[n])+'</h3><p>'+(n<0?T.finishState:n===1?T.startFromRecipe:n===2?T.startProduction:T.missionHints[n])+'</p>'+(n<0?'':btn('goal',T.go+icon('arrow',14),'text-link'))+'</div></section>';
}
function feed(limit) {
  return S.news.slice(0,limit).map(n=>'<article class="news-entry"><span class="wire-dot '+n.type+'"></span><div><div class="news-meta">'+T[n.type]+' <b>·</b> '+T.dayTag+' '+String(n.day).padStart(3,'0')+'</div><strong>'+esc(n.title)+'</strong>'+(n.detail?'<p>'+esc(n.detail)+'</p>':'')+'</div></article>').join('');
}
function overview() {
  return '<div class="two-col"><div>'+mission()+'</div><section class="panel">'+head(T.pulse,T.marketTag,navbtn('market',T.allMarket+icon('arrow',14),'text-link'))+marketTable(DB.raw)+'</section></div><section class="panel feed">'+head(T.feed,T.feedTag,navbtn('news',T.allNews+icon('arrow',14),'text-link'))+feed(3)+'</section>'+panel(T.periodChart,financeGraphs());
}
function emptyCatalog() {
  return panel(T.designFirst,empty(T.emptyCatalog)+navbtn('design',T.newDesign+icon('arrow',16),'primary wide'));
}
function marketView() {
  const raw=U.tab==='raw',k=raw?U.raw:U.product, p=S.player;
  const tabs='<div class="tabs">'+['raw','products'].map((v,i)=>btn('marketTab',[T.rawTab,T.productTab][i],v===U.tab?'active':'','data-id="'+v+'"')).join('')+'</div>';
  if(!raw && !k) return tabs+emptyCatalog();
  const goods=(raw?DB.raw:p.catalog).map(i=>btn('good',itemLogo(i)+'<span>'+esc(DB.goods[i].name)+'</span><strong>'+won(marketPrice(S,i))+'</strong>'+delta(i),i===k?'good active':'good','data-id="'+i+'"')).join('');
  if(!raw && !p.unlocked.includes(k)){
    return tabs+'<div class="two-col">'+panel(T.productTab,'<div class="goods-list">'+goods+'</div>')+
      panel(esc(DB.goods[k].name),empty(T.prototypeMarket)+navbtn('production',T.prototype,'subtle'))+'</div>';
  }
  let form;
  if(raw) {
    const q=quote(S,k,U.route,U.qty);
    const virtual=!!workflow()?.resourceRates;
    form=select('route',T.route,options(Object.keys(DB.trade.routes),U.route,v=>DB.trade.routes[v].name))+select('qty',T.amount,qtyOptions(DB.trade.lots,U.qty))+
      row(virtual?T.resourceProvider:T.source,firmName(q.seller))+row(T.stock,pcs(q.stock))+row(virtual?T.resourceRate:T.unitPrice,won(q.unit))+
      (virtual?'':row(T.freight,won(q.freight))+row(T.tariff,won(q.tariff))+row(T.landed,won(q.landed)))+
      row(T.daysTo,q.days+' '+T.dayUnit)+row(T.total,won(q.total))+btn('order',T.order+icon('arrow',16),'primary wide');
  } else {
    const can=exportLimit(S,k);
    const ask=askingPrice(S,p,k),net=Math.round(ask*(1-channelFor(p).fee));
    form=channelForm(p)+row(T.stock,pcs(p.stock[k]))+row(T.listPrice,won(ask))+row(T.channelNet,won(net))+row(T.saleMargin,won(net-(p.stock[k]?p.basis[k]:unitRecipe(S,k))))+select('rate',T.pricePolicy,options(DB.market.priceWeights,p.quotes[k],v=>Math.round(v*DB.development.percent)+'%'));
    if(DB.sector.mode==='service') form+='<p>'+T.serviceHelp+'</p>';
    else form+=select('retailShare',T.shareTitle,options(DB.operations.retailShares,p.retailShare?.[k]??1,v=>T.shareLabels[DB.operations.retailShares.indexOf(v)]))+'<p>'+T.shareHelp+'</p><hr>'+row(T.exportPrice,won(exportQuote(S,k)))+row(T.exportLimit,pcs(can))+select('exportQty',T.amount,qtyOptions(DB.trade.lots,U.exportQty))+btn('export',T.exportBtn+icon('arrow',16),'primary wide')+'<p>'+T.exportHelp+'</p>';
  }
  const peer=raw?null:contractQuote(S,k,U.buyer),back=raw?buybackQuote(S,k):null;
  const wholesale=raw?panel(T.buyback,'<p>'+T.buybackHelp+'</p>'+row(T.resaleUnit,won(back.unit))+row(T.buybackLimit,pcs(back.limit))+select('resaleQty',T.amount,qtyOptions(DB.trade.lots,U.resaleQty))+btn('resell',T.buyback,'wide subtle')):panel(T.contract,'<p>'+T.contractHelp+'</p>'+select('buyer',T.buyer,options(DB.ai.firms.filter(d=>!d.raw).map(d=>d.id),U.buyer,firmName))+row(T.contractUnit,won(peer.unit))+row(T.contractLimit,pcs(peer.limit))+select('contractQty',T.amount,qtyOptions(DB.operations.batch,U.contractQty))+btn('contract',T.contractBtn,'wide subtle'));
  return tabs+'<div class="two-col"><div>'+panel(raw?T.rawTab:T.productTab,'<p>'+ (raw?T.marketLead:T.priceHelp)+'</p><div class="goods-list">'+goods+'</div>'+row(T.holding,pcs(p.stock[k]))+row(T.unitSpace,unitSpace(k)+' '+T.warehouseUnit)+row(T.marketDemand,pcs(S.market[familyOf(k)].demand))+ (raw && workflow()?.resourceRates?'':row(T.exchangeRate,fmt(S.fx))))+((raw?!workflow()?.resourceRates:DB.sector.mode!=='service')?wholesale:'')+'</div>'+panel(esc(DB.goods[k].name),form)+'</div>';
}
function materialList(items,links=false) {
  return '<ul class="material-list">'+items.map(({id,have,need})=>{
    const label='<span>'+esc(DB.goods[id].short)+'</span><strong class="'+(have<need?'down':'up')+'">('+fmt(have)+'/'+fmt(need)+')</strong>';
    return '<li>'+(links && have<need?btn('buyMaterial',label,'material-link','data-id="'+id+'"'):label)+'</li>';
  }).join('')+'</ul>';
}
function productionView() {
  const p=S.player,k=U.sku,g=DB.goods[k],cap=facility(S);
  if(!g) return emptyCatalog();
  const digital=DB.sector.mode==='digital',ready=p.unlocked.includes(k),design=S.designs?.[k];
  const recipes=p.catalog.map(id=>btn('sku',itemLogo(id)+'<span>'+esc(DB.goods[id].name)+'</span>'+
    tag(p.unlocked.includes(id)?T.ready:T.prototypeWaiting,p.unlocked.includes(id)?'green':'amber'),
    id===k?'good active':'good','data-id="'+id+'"')).join('');
  const specs=design?designSummary(design):'';
  const due=ready?nextMonthlyBatch(S,k):0;
  const planned=p.materialRequest?.k===k?p.materialRequest.qty:due;
  const alert=missingFor(S,k,planned)?'<div class="material-alert" role="alert"><strong>'+T.missionIssue+'</strong>'+materialList(materialNeeds(S,k,planned),true)+'</div>':'';
  const recipe=row(T.materials,T.materialMissing)+materialList(materialNeeds(S,k,ready?Math.max(1,planned):1))+
    row(T.conversion,won(g.conversion))+row(T.unitCost,won(recipeCost(S,k)))+
    (workflow()?row(T.workflowText,workflow().stages.join(' → ')):'');
  const scheduled=p.jobs.some(job=>job.k===k);
  const status=ready?'':row(T.prototypeDue,gameDate(design.readyDay).toISOString().slice(0,10))+
    row(T.daysLeft,Math.max(0,design.readyDay-S.day)+' '+T.dayUnit);
  const manual=ready && !p.releases?.[k] && (!digital||!scheduled)?'<details class="manual-actions"><summary>'+T.singleBatch+'</summary>'+
    select('batch',T.amount,qtyOptions(DB.operations.batch,U.batch))+btn('make',T.make+icon('arrow',16),'wide subtle')+'</details>':'';
  const max=digital?1:DB.planning.monthlyLimit;
  const plan='<p>'+(digital?T.monthlyDigital:T.monthlyHint)+'</p>'+
    '<form id="monthly-form" class="monthly-form"><label for="monthly-quantity">'+T.monthlyQuantity+'</label>'+
    '<input id="monthly-quantity" name="monthlyQuantity" type="number" min="0" max="'+max+'" value="'+esc(U.monthlyDraft?.[k]??p.plans[k]?.qty??0)+'" required>'+
    '<button type="submit" class="primary" data-next="monthly">'+T.save+'</button></form>'+
    row(T.monthlyQueued,pcs(monthlyQueued(S,k)))+manual;
  const jobs=p.jobs.length?p.jobs.map(j=>row(esc(DB.goods[j.k].name),productionStage(j)+' · '+pcs(j.qty)+' · '+T.progress+' '+(j.qty*DB.goods[j.k].work-j.progress).toFixed(1))).join(''):empty(T.noJobs);
  return '<div class="two-col">'+panel(T.sku,navbtn('design',T.newDesign,'subtle')+'<div class="goods-list">'+recipes+'</div>'+
    row(T.capacity,fmt(cap.work)+' '+T.workUnit)+row(T.status,T[bottleneck(S)])+btn('lines',T.line+' · '+won(DB.operations.lineCost),'wide subtle'))+
    panel(esc(g.name),status+alert+recipe+specs+(p.releases?.[k]?tag(T.released,'green'):''))+'</div>'+panel(T.monthly,plan)+panel(T.queue,jobs);
}
function logisticsView() {
  const p=S.player,cap=facility(S),cargo=S.cargos.filter(c=>c.owner==='player'),rule=p.reorder?.[U.material]||{};
  const orders=select('material',T.item,options(DB.raw,U.material,k=>esc(DB.goods[k].name)))+select('target',T.targetStock,options(DB.planning.targets,rule.target||0,v=>v?pcs(v):T.disabled))+select('ceiling',T.ceiling,options(DB.planning.ceilings,rule.ceiling||DB.planning.initialCeiling,v=>won(v*DB.goods[U.material].base)))+select('priority',T.route,options(DB.planning.routes,rule.priority||DB.planning.routes[0],v=>v==='cost'?T.costPriority:T.timePriority));

  return '<div class="two-col">'+panel(T.arrivalWork,'<p>'+T.logisticsHelp+'</p>'+row(T.dock,fmt(cap.dock)+' '+T.perday)+row(T.usedStorage,fmt(occupied(S,p))+' / '+fmt(cap.storage))+row(T.status,T[bottleneck(S)])+btn('docks',T.dockUpgrade+' · '+won(DB.operations.dockCost),'wide subtle'))+panel(T.stock,[...DB.raw,...p.catalog].map(i=>[i,p.stock[i]]).map(([i,n])=>row(esc(DB.goods[i].name),pcs(n))).join(''))+'</div>'+panel(T.replenish,'<p>'+T.replenishHelp+'</p>'+orders)+panel(T.shipment,'<p>'+T.spaceHelp+'</p>'+(cargo.length?cargo.map(c=>row(esc(DB.goods[c.k].short)+' · '+(c.route==='export'?T.export:c.route==='loading'?T.loading:DB.trade.routes[c.route].name),pcs(c.qty)+' · '+(c.due<=S.day?T.backlog:T.dayPrefix+c.due))).join(''):empty(T.noCargo)));
}
function financeGraph(title,key,theme) {
  const points=S.financeHistory||[], latest=points.at(-1);
  const current=latest?.[key]??0;
  if(points.length<2) return '<figure class="finance-graph '+theme+'"><figcaption>'+title+'</figcaption><strong>'+won(current)+'</strong><p>'+T.chartMore+'</p></figure>';
  const low=Math.min(0,...points.map(p=>p[key])), high=Math.max(0,...points.map(p=>p[key]));
  const y=value=>high===low?45:8+(high-value)/(high-low)*74;
  const first=points[0].day,last=latest.day;
  const coords=points.map(p=>[6+(p.day-first)/Math.max(1,last-first)*288,y(p[key])]);
  const path=coords.map(([x,h])=>x.toFixed(1)+','+h.toFixed(1)).join(' ');
  const [x,end]=coords.at(-1),zero=y(0);
  return '<figure class="finance-graph '+theme+'"><figcaption>'+title+'</figcaption><strong>'+won(current)+'</strong>'+
    '<svg viewBox="0 0 300 90" role="img" aria-label="'+title+'"><line x1="0" y1="'+zero+'" x2="300" y2="'+zero+'"/>'+
    '<polyline points="'+path+'"/><circle cx="'+x+'" cy="'+end+'" r="3"/></svg>'+
    '<div class="chart-dates"><span>'+gameDate(first).toISOString().slice(5,10)+'</span><span>'+gameDate(last).toISOString().slice(5,10)+'</span></div></figure>';
}
function financeGraphs() {
  return '<div class="finance-graphs">'+financeGraph(T.revenueChart,'revenue','revenue')+financeGraph(T.profitChart,'profit','profit')+financeGraph(T.cashChart,'cash','cash-chart')+'</div>';
}
function financeView() {
  const p=S.player,b=DB.finance;
  const balances=row(T.balance,won(p.cash))+row(T.income,won(p.profit))+row(T.daily,won(facility(S).daily))+row(T.target,won(b.goalProfit))+'<p>'+T.profitHelp+'</p>';
  const lending=row(T.debt,won(p.debt))+row(T.limit,won(b.creditLimit))+row(T.creditAvailable,won(b.creditLimit-p.debt))+
    row(T.repaymentAvailable,won(Math.max(0,Math.min(p.cash,p.debt))))+row(T.interest,(annualRate(p)*DB.development.percent).toFixed(2)+'%');
  const form='<form id="loan-form"><label class="field" for="loan-amount">'+T.loanAmount+
    '<input id="loan-amount" name="loanAmount" type="text" inputmode="numeric" autocomplete="off" value="'+esc(U.loanAmount||'')+'" required></label>'+
    '<p>'+T.loanAmountHint+'</p><div class="actions"><button type="submit" name="bankAction" value="borrow" class="primary">'+T.borrow+'</button>'+
    '<button type="submit" name="bankAction" value="repay" class="subtle">'+T.repay+'</button></div></form>';
  return panel(T.periodChart,financeGraphs())+'<div class="two-col">'+panel(T.cashflow,balances)+panel(T.debt,lending+form+'<p>'+T.creditHelp+'</p>')+'</div>' +panel(T.ledger,S.ledger.length?'<div class="table-wrap"><table><thead><tr>'+[T.date,T.description,T.amountMoney,T.balance].map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+S.ledger.map(l=>'<tr><td>'+T.dayPrefix+l.day+'</td><td>'+esc(l.label)+'</td><td class="'+(l.amount>=0?'up':'')+'">'+won(l.amount)+'</td><td>'+won(l.balance)+'</td></tr>').join('')+'</tbody></table></div>':empty(T.noHistory));
}
function firmsView() {
  const d=profile(U.firm),f=S.firms[d.id];
  return '<div class="two-col">'+panel(T.firms,'<p>'+T.firmIntro+'</p><div class="goods-list">'+DB.ai.firms.map(x=>btn('firm',icon(x.raw?'box':'production')+'<span>'+x.name+'</span>'+tag(x.raw?T.supplier:T.rival),x.id===U.firm?'good active':'good','data-id="'+x.id+'"')).join('')+'</div>')+panel(d.name,'<p>'+d.style+'</p>'+row(T.activeProduct,DB.goods[f.product].name)+row(T.cash,won(f.cash))+row(T.capacityShort,fmt(f.capacity*outputFactor(S,f.id)))+row(T.stock,pcs(f.stock[f.product]))+(d.raw?'':row(T.sku,f.unlocked.map(k=>DB.goods[k].short).join(' · '))+row(T.volume,pcs(f.volume)))+row(T.reason,T[f.reason])+btn('firmMap',T.viewMap+icon('arrow',14),'subtle wide'))+'</div>';
}
