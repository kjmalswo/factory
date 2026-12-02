'use strict';
const recipeCost = (s,k) => DB.goods[k].conversion + sum(entries(DB.goods[k].bom).map(([i,n])=>n*marketPrice(s,i)));
const unitRecipe = (s,k) => recipeCost(s,k)/(DB.sector.licenseRun||1);
const possible = (f,k) => Math.min(...entries(DB.goods[k].bom).map(([i,n])=>Math.floor(f.stock[i]/n)));
const workLeft = f => sum(f.jobs.map(j=>j.qty*DB.goods[j.k].work-j.progress));
function research(s,f,k) {
  if(f.id==='player') fail('locked');
  if(!DB.products.includes(k)) fail('invalid');
  if(f.unlocked.includes(k)) fail('duplicate');
  const cost=DB.goods[k].research || DB.ai.launchCost;
  afford(f,cost); cash(s,f,-cost,T.research); f.profit-=cost; f.unlocked.push(k);
  f.quotes[k]=f.id==='player' ? 1 : marketPrice(s,k);
}
function batchLimit(k) {
  return DB.sector.mode==='digital'?1:Math.max(1,Math.floor(DB.operations.wipLimit/DB.goods[k].work));
}
function queueIssue(s,f,k,qty) {
  if(f.id==='player' && !f.sites.includes('office')) return 'requiresOffice';
  if(!f.unlocked.includes(k)) return 'locked';
  if(DB.sector.mode==='assembly' && f.id==='player' && !f.milestones[4]) return 'capacityNeed';
  if(DB.sector.mode==='digital' && (f.releases?.[k]||f.jobs.some(j=>j.k===k))) return 'alreadyReleased';
  if(!Number.isSafeInteger(qty)||qty<1||qty>batchLimit(k)) return 'workInvalidQty';
  if(qty>possible(f,k)) return 'missing';
  const g=DB.goods[k];
  if(workLeft(f)+qty*g.work>DB.operations.wipLimit) return 'queueFull';
  return f.cash<g.conversion*qty?'shortCash':null;
}
function enqueue(s,f,k,qty) {
  const issue=queueIssue(s,f,k,qty);
  if(issue) fail(issue);
  const g=DB.goods[k];
  cash(s,f,-g.conversion*qty,T.conversion+' · '+g.short);
  let cost=g.conversion;
  for(const [i,n] of entries(g.bom)) { cost+=f.basis[i]*n; f.stock[i]-=n*qty; }
  f.jobs.push({k,qty,initialQty:qty,progress:0,cost});
  if(f.id==='player'){
    const plan=f.plans[k];
    if(plan){
      const month=monthInfo(s.day).key;
      if(plan.month!==month){plan.month=month;plan.queued=0;}
      plan.queued+=qty;
    }
    if(f.materialRequest?.k===k){
      f.materialRequest.qty-=qty;
      if(f.materialRequest.qty<=0) delete f.materialRequest;
    }
  }
}
function productionDay(s,f) {
  let budget=facility(s,f).work*outputFactor(s,f.id);
  while(budget>0 && f.jobs.length) {
    const j=f.jobs[0], g=DB.goods[j.k];
    const space=spaceFor(s,f,j.k);
    if(space<=0) break;
    const progress=Math.min(budget,Math.min(space,j.qty)*g.work-j.progress);
    j.progress+=progress; budget-=progress;
    const done=Math.floor(j.progress/g.work);
    if(done) {
      if(DB.sector.mode==='digital') {
        (f.releases??={})[j.k]=true;
        f.profit-=j.cost;
      } else addStock(f,j.k,done,done*j.cost);
      j.qty-=done; j.progress-=done*g.work;
      if(f.id==='player'){
        const produced=f.produced??={};
        produced[j.k]=(produced[j.k]||0)+done;
        f.milestones[2]=true;news(s,'typeOps',T.manufactured,g.short+' × '+done);
      }
    }
    if(!j.qty) f.jobs.shift();
  }
}
function monthInfo(day) {
  const date=gameDate(day),year=date.getUTCFullYear(),month=date.getUTCMonth();
  return {key:date.toISOString().slice(0,7),date:date.getUTCDate(),
    days:new Date(Date.UTC(year,month+1,0)).getUTCDate()};
}
function defaultMonthlyQty() {
  return DB.sector.mode==='digital' ? 1 : DB.operations.batch[0]*DB.planning.monthlyFactor;
}
function setMonthlyPlan(s,k,qty) {
  requireOffice(s);
  if(s.over) fail('insolvent');
  if(!s.player.catalog.includes(k)) fail('invalid');
  const limit=DB.sector.mode==='digital'?1:DB.planning.monthlyLimit;
  if(!Number.isSafeInteger(qty)||qty<0||qty>limit) fail('monthlyLimit');
  const plan=s.player.plans[k]??={month:null,queued:0};
  plan.qty=qty;
}
function monthlyQueued(s,k) {
  const plan=s.player.plans[k];
  return plan?.month===monthInfo(s.day).key ? plan.queued : 0;
}
function monthlyDue(s,k,day=s.day) {
  const p=s.player, plan=p.plans[k];
  if(!plan?.qty || p.releases?.[k]) return 0;
  const month=monthInfo(day), queued=plan.month===month.key?plan.queued:0;
  return Math.max(0,Math.ceil(plan.qty*month.date/month.days)-queued);
}
function nextMonthlyBatch(s,k,includePending=false) {
  if(!includePending && !s.player.unlocked.includes(k)) return 0;
  const goods=DB.goods[k];
  const size=Math.max(1,Math.floor(facility(s).work/goods.work));
  return Math.min(size,monthlyDue(s,k,s.day+1));
}
function materialNeeds(s,k,qty) {
  return entries(DB.goods[k].bom).map(([id,count])=>({id,have:s.player.stock[id]||0,need:count*qty}));
}
function missingFor(s,k,qty) {
  return qty>0 && materialNeeds(s,k,qty).some(item=>item.have<item.need);
}
function runWorkPlan(s) {
  const p=s.player;
  if(DB.sector.mode==='assembly' && !p.milestones[4]) return;
  for(const k of Object.keys(p.plans)){
    if(!p.unlocked.includes(k)) continue;
    if(DB.sector.mode==='digital' && p.jobs.some(job=>job.k===k)) continue;
    const due=monthlyDue(s,k);
    if(!due) continue;
    const g=DB.goods[k], capacity=Math.max(1,Math.floor(facility(s).work/g.work));
    const qty=Math.min(due,capacity,possible(p,k),Math.floor(p.cash/g.conversion),Math.floor((DB.operations.wipLimit-workLeft(p))/g.work));
    if(qty>0) enqueue(s,p,k,qty);
  }
}
function productionStage(job) {
  const stages=workflow()?.stages;
  if(!stages) return T.working;
  const unitProgress=job.progress/DB.goods[job.k].work;
  return stages[Math.min(stages.length-1,Math.floor(unitProgress*stages.length))];
}

function openServiceDay(s,f) {
  if(DB.sector.mode!=='service') return;
  for(const k of productKeys()) {
    const left=f.stock[k];
    if(!left) continue;
    f.profit-=left*f.basis[k];f.stock[k]=0;
    if(f.id==='player') news(s,'typeOps',T.disposed,DB.goods[k].short+' × '+left);
  }
}
function issueLicenses(f) {
  if(DB.sector.mode!=='digital') return;
  for(const k of Object.keys(f.releases||{})) {
    f.stock[k]=channelCapacity(f);f.basis[k]=0;
  }
}
