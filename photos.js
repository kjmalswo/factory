const photoTypes=['image/png','image/jpeg','image/webp']
const urls=new WeakMap()
let outputPhotos=[]
function photoURL(file){
  if(!urls.has(file))urls.set(file,URL.createObjectURL(file))
  return urls.get(file)
}
function thumb(item){
  return item?.photo?`<img class="thumb" alt="" src="${photoURL(item.photo)}">`:''
}
function photoForm(){
  return `<div class="photoForm">
    <div class="row">참조 사진 <small>PNG · JPG · WebP / 최대 12MB</small></div>
    <div id="photoView"></div>
    <input type="file" hidden id="choosePhoto" accept="${photoTypes.join(',')}">
    <div class="row"><button type="button" class="outline" id="pickPhoto">${icon('image')}사진 선택</button>
    <button type="button" class="plain" id="removePhoto">사진 제거</button></div>
    <p id="photoError" role="alert"></p>
  </div>`
}
async function validatePhoto(file){
  if(!photoTypes.includes(file.type)||file.size>videoDB.photoLimit)throw Error('PNG, JPG, WebP 파일을 12MB 이하로 선택해 주세요.')
  const img=new Image()
  img.src=photoURL(file)
  await img.decode()
  if(!img.naturalWidth||img.naturalWidth*img.naturalHeight>48000000)throw Error('4,800만 화소 이하의 사진을 선택해 주세요.')
}
function editPhoto(item,form){
  const attachment={file:item?.photo,id:item?.photoId}
  const input=form.querySelector('#choosePhoto')
  const remove=$('#removePhoto'),view=$('#photoView'),error=$('#photoError')
  const pick=$('#pickPhoto'),submit=form.querySelector('button[type="submit"]')
  function draw(){
    view.innerHTML=attachment.file?thumb({photo:attachment.file})+'<span>'+esc(attachment.file.name)+'</span>':''
    remove.hidden=!attachment.file
    form.querySelector('#recordBody').setCustomValidity('')
  }
  pick.onclick=()=>input.click()
  remove.onclick=()=>{
    attachment.file=null
    input.value='';error.textContent='';draw()
  }
  input.onchange=async()=>{
    const file=input.files[0]
    if(!file)return
    submit.disabled=pick.disabled=remove.disabled=true
    error.textContent=''
    try{
      await validatePhoto(file)
      attachment.file=file
      attachment.id=recordId()
      draw()
    }catch(e){error.textContent=e.name==='Error'?e.message:'사진을 열지 못했어요. 파일을 다시 선택해 주세요.'}
    finally{submit.disabled=pick.disabled=remove.disabled=false;input.value=''}
  }
  draw()
  return attachment
}
function usedPhotos(list,library){
  const used=new Set(list.flatMap(cut=>cutRecords(cut,library).records.map(r=>r.id)))
  const files=new Set()
  return library.filter(r=>used.has(r.id)&&r.photo).map(r=>{
    const ext={'image/png':'png','image/webp':'webp','image/jpeg':'jpg'}[r.photo.type]
    const safe=r.photo.name.replace(/[\\/:*?"<>|\x00-\x1F]/g,'_').replace(/^\.+/,'').slice(0,150)
    const base=safe.replace(/\.[^.]+$/,'')||'reference'
    let filename=/\.(png|jpe?g|webp)$/i.test(safe)?safe:base+'.'+ext
    let i=2
    while(files.has(filename.toLowerCase()))filename=base+'-'+(i++)+'.'+ext
    files.add(filename.toLowerCase())
    return {...r,filename}
  })
}
function dataURL(blob){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result)
    reader.onerror=()=>reject(reader.error)
    reader.readAsDataURL(blob)
  })
}
async function exportProject(){
  try{
    const snapshot=structuredClone(state)
    for(const r of snapshot.library)if(r.photo){
      r.photo={name:r.photo.name,data:await dataURL(r.photo)}
    }
    download(JSON.stringify(snapshot,null,2),'json')
  }catch{openModal('파일 저장 실패','사진을 포함한 프로젝트를 내보내지 못했습니다.')}
}
async function readProject(raw){
  const project=parseProject(raw)
  for(const r of project.library)if(r.photo){
    const {name,data}=r.photo
    const type=/^data:(image\/(?:png|jpeg|webp));base64,/.exec(data)?.[1]
    if(!type||typeof name!=='string'||data.length>videoDB.photoLimit*1.34)throw Error()
    const bytes=Uint8Array.from(atob(data.split(',')[1]),x=>x.charCodeAt(0))
    r.photo=new File([bytes],name,{type})
    r.photoId||=recordId()
    await validatePhoto(r.photo)
  }
  return project
}
function attachments(){
  if(!outputPhotos.length)return ''
  return `<div class="outputRefs">${outputPhotos.map((r,i)=>`
    <div class="row">${thumb(r)}<div><strong>${esc(r.name)}</strong><small>${esc(r.filename)}</small></div>
    ${button('photoCopy:'+i,'copy','사진 복사','mini')}
    <a href="${photoURL(r.photo)}" download="${esc(r.filename)}" aria-label="${esc(r.filename)} 저장">${icon('download')}</a></div>`).join('')}</div>
    <p class="note">붙여넣는 앱에 따라 사진이나 글만 전달될 수 있어요. ${outputPhotos.length>1?'한 장만 받는 앱을 위해 파일명이 적힌 모음 이미지도 복사해요. ':''}ZIP에는 사용한 원본 사진과 프롬프트가 들어갑니다.</p>
    <p id="copyStatus" role="status"></p>`
}
async function pngFor(refs){
  if(refs.length===1&&refs[0].photo.type==='image/png')return refs[0].photo
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  const columns=Math.ceil(Math.sqrt(refs.length))
  const size=Math.min(900,Math.floor(6000/columns))
  if(refs.length>1){
    canvas.width=columns*size
    canvas.height=Math.ceil(refs.length/columns)*size
    ctx.fillStyle='#18191b';ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.fillStyle='white';ctx.font=Math.round(size*.037)+'px sans-serif'
  }
  for(const [i,r] of refs.entries()){
    const img=new Image()
    img.src=photoURL(r.photo)
    await img.decode()
    if(refs.length===1){
      canvas.width=img.naturalWidth;canvas.height=img.naturalHeight
      ctx.drawImage(img,0,0)
    }else{
      const x=i%columns*size,y=Math.floor(i/columns)*size
      const scale=Math.min(size*.96/img.naturalWidth,size*.88/img.naturalHeight)
      const w=img.naturalWidth*scale,h=img.naturalHeight*scale
      ctx.drawImage(img,x+(size-w)/2,y+size*.45-h/2,w,h)
      ctx.fillText(r.filename,x+size*.02,y+size*.965,size*.96)
    }
  }
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error()),'image/png'))
}
async function copyReferences(index){
  const status=$('#copyStatus'),text=$('#output').value
  const refs=index===undefined?outputPhotos:[outputPhotos[index]]
  try{
    const types={'image/png':pngFor(refs)}
    if(index===undefined){
      types['text/plain']=new Blob([text],{type:'text/plain'})
      types['text/html']=Promise.all(refs.map(async r=>
        `<p>${esc(r.filename)}</p><img alt="${esc(r.filename)}" src="${await dataURL(r.photo)}">`
      )).then(parts=>new Blob(['<pre>'+esc(text)+'</pre>',...parts],{type:'text/html'}))
    }
    await navigator.clipboard.write([new ClipboardItem(types)])
    status.textContent=index===undefined?'프롬프트와 사진을 복사했어요. 붙여넣은 내용을 확인하세요.':'사진을 복사했어요.'
  }catch{status.textContent='이 브라우저에서 사진 복사를 완료하지 못했어요. 원본을 내려받아 첨부하세요.'}
}
async function zipReferences(){
  const status=$('#copyStatus')
  try{
    const files={'prompt.txt':fflate.strToU8($('#output').value)}
    for(const r of outputPhotos)files[r.filename]=new Uint8Array(await r.photo.arrayBuffer())
    download(fflate.zipSync(files,{level:0}),'zip')
  }catch{status.textContent='ZIP 생성에 실패했습니다. 사진과 TXT를 개별 저장해 주세요.'}
}
