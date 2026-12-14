const focalMM=s=>option(s,'lens')[5]
const lensModel=s=>option(s,'optics')?.[5]
const withinLens=(model,mm)=>!model||(mm>=model.min&&mm<=model.max)
function projection(s){
  const mm=focalMM(s)
  const type=lensModel(s)?.projection
  const squeeze=typeof type==='number'?type:1
  if(type==='fisheye')return {angle:'대각선 약 180°',fish:true}
  const width=db.focal.width*squeeze
  const degrees=2*Math.atan(width/(2*mm))*180/Math.PI
  return {angle:'수평 약 '+degrees.toFixed(1)+'°',squeeze}
}
function fieldPreview(s,large=false){
  const mm=focalMM(s)
  if(!mm)return ''
  const {sceneWidth,base}=db.focal
  const {fish,squeeze}=projection(s)
  if(fish)return picture(option(s,'optics')[4],large?s:null)
  const width=sceneWidth*base/mm*squeeze
  const height=width*2/3
  const x=(sceneWidth-width)/2,y=(sceneWidth*2/3-height)/2
  return `<svg class="fieldScene" viewBox="${x} ${y} ${width} ${height}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${mm}mm 화각 예시" style="${large?colorEffect(s):''}">
    <use href="assets/landscape.svg#scene"></use></svg>`
}
function focalGroup(s){
  const mm=focalMM(s), model=lensModel(s)
  const {bands,lengths}=db.focal
  const [,category,use]=bands.find(([max])=>mm<=max)||[]
  const example={lens:lengths.indexOf(db.focal.example)+1,optics:0}
  const summary=mm?`<div class="fieldInfo">${fieldPreview(s)}<div>
    <strong>${mm}mm · ${category}</strong>
    <span>${projection(s).angle}</span>
    <p>${model?model.model:use}</p>
    <small>${model?.projection==='fisheye'?'풀프레임 대각선 어안':model?.projection?'풀프레임 · 디스퀴즈 후 가로 기준':'풀프레임 · 같은 촬영 위치'}</small>
    </div></div>`:`<div class="fieldInfo">${fieldPreview(example)}<div>
    <strong>자동 · ${db.focal.example}mm 예시</strong>
    <p>숫자를 고르면 같은 위치에서 보이는 범위가 바뀝니다.</p>
    <small>자동일 때는 초점거리를 지정하지 않아요.</small></div></div>`
  return `<div class="row groupTitle"><h2>${db.groups.lens[0]}</h2>${button('info:lens','info','','small','초점거리와 화각 설명')}
    <div class="spacer"></div>${button('choose:lens:0',mm?'rotate-ccw':'check','자동','mini')}</div>
    <div class="focalBox">${summary}
    ${bands.map(([max,title,use],i)=>{
      const points=lengths.filter(n=>n<=(max)&&(!i||n>bands[i-1][0])).sort((a,b)=>a-b)
      return `<div class="focalRow"><span title="${use}">${title}</span><div>${points.map(n=>`
        <button data-act="choose:lens:${lengths.indexOf(n)+1}" aria-pressed="${n===mm}" class="${withinLens(model,n)?'':'outside'}" title="${n}mm · ${use}${withinLens(model,n)?'':' · 선택하면 렌즈 모델 해제'}">${n}<small>mm</small></button>`).join('')}</div></div>`
    }).join('')}</div>
    ${model?'<p class="note">지금 렌즈에서 지원하지 않는 초점거리를 선택하면 모델이 해제돼요.</p>':''}`
}
function modelCard(s,index,item){
  const [name,desc,,,art,model]=item
  const special=art.endsWith('-special')
  return `<div class="cineItem"><button class="card modelCard" data-act="film:optics:${index}" aria-pressed="${s.optics===index}">
    ${special?picture(art):''}
    <div class="cardtext"><strong>${special?name:model.model}</strong>
    <span>${special?model.model:name+' · '+desc}</span>
    ${special?'<small>'+desc+'</small>':''}</div>
    <div class="tick">${icon('check',14)}</div></button></div>`
}
function modelList(s,items){
  const groups=['특수 렌즈','줌렌즈','시네마 렌즈']
  const models=items.map((item,i)=>({item,i})).filter(({item})=>item?.[5])
  return '<p class="note">실제 모델을 선택하면 초점거리가 맞춰집니다. 사진은 효과를 보여 주는 참고 이미지예요.</p>'+
    groups.map((label,i)=>`<h3 class="modelTitle">${label}</h3><div class="grid cinematic ${i?'compactModels':''}">
    ${models.slice(i*4,i*4+4).map(({item,i})=>modelCard(s,i,item)).join('')}</div>`).join('')
}
function setFocal(cut,index){
  const s=cut.settings
  s.lens=index
  if(!withinLens(lensModel(s),focalMM(s))){
    s.optics=0
    notify('초점거리에 맞춰 렌즈 모델을 해제했어요.')
  }
  cut.ref=index?'lens':s.optics?'optics':db.startRef
}
function matchModel(cut){
  const s=cut.settings,model=lensModel(s)
  if(model&&!withinLens(model,focalMM(s))){
    s.lens=db.focal.lengths.indexOf(model.start)+1
    notify(model.start+'mm로 설정했어요.')
  }
  if(model&&!option(s,'optics')[4].endsWith('-special')&&!model.projection)cut.ref='lens'
  if(s.cameraPath===1&&fixedLens(s)){
    s.cameraPath=0
    notify('단렌즈에 맞춰 돌리 줌을 해제했어요.')
  }
}
function fixedLens(s){
  const model=lensModel(s)
  return model?model.min===model.max:[1,3,4].includes(s.optics)
}
function lensInstructions(s,english){
  const model=lensModel(s)
  const mm=focalMM(s)
  const optics=option(s,'optics')?.[english?3:2]
  if(model){
    const setting=model.max!==model.min||model.projection==='fisheye'
      ? (english?' at '+mm+'mm':' · '+mm+'mm 설정'):''
    return (english?'Full-frame ':'풀프레임 ')+optics.replace(model.model,model.model+setting)
  }
  const lens=mm?(english?'full-frame ':'풀프레임 ')+option(s,'lens')[english?3:2]:''
  return [lens,optics].filter(Boolean).join(', ')
}
