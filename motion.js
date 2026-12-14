// A small perspective scene lets the viewer compare camera paths without a video download.
function drawLandscape(canvas, motion, progress) {
  const ctx = canvas.getContext('2d')
  const {width:w,height:h} = canvas
  const t = progress * progress * (3 - 2 * progress)
  const rotation = motion === 5 ? (t - .5) * 1.8 : 0
  const distance = motion === 3 ? 14 - t*9 : motion === 4 ? 5 + t*9 : 9
  const yaw = motion === 1 ? (t - .5)*1.1 : 0
  const pitch = motion === 2 ? (t - .5)*.72 : 0
  const sin = Math.sin, cos = Math.cos
  const sky = ctx.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,'#38728d')
  sky.addColorStop(.5,'#ffdcab')
  sky.addColorStop(1,'#ed9961')
  ctx.fillStyle=sky
  ctx.fillRect(0,0,w,h)
  const polys = []
  function project([x,y,z]) {
    const a = x*cos(rotation)-z*sin(rotation)
    const b = z*cos(rotation)+x*sin(rotation)+distance
    const d = a*sin(yaw)+b*cos(yaw)
    const depth = d*cos(pitch)+(y-1.45)*sin(pitch)
    const scale = w*.75/Math.max(.05,depth)
    return [w/2 + (a*cos(yaw)-b*sin(yaw))*scale,h/2-((y-1.45)*cos(pitch)-d*sin(pitch))*scale,depth]
  }
  function polygon(color,...pts) {
    const pv = pts.map(project)
    if(pv.some(p=>p[2] <= 0)) return
    polys.push({color,pv,d:pv.reduce((a,p)=>a+p[2],0)/pts.length})
  }
  const horizon = h/2+w*.75*Math.tan(pitch)
  ctx.fillStyle='#709593'
  ctx.fillRect(0,horizon,w,h)
  ctx.fillStyle='#78774c'
  const shore = h/2 + w*.75*Math.tan(pitch+Math.atan(1.45/(distance+4)))
  ctx.fillRect(0,shore,w,h)
  for(let i=0;i<42;i++){
    const a=i*.33, x=sin(a)*43, z=cos(a)*43
    const u=cos(a)*18, v=sin(a)*18, y=8+6*sin(i*2.7)
    polygon(i%2?'#587884':'#709098',[x-u,0,z+v],[x,y,z],[x+u,0,z-v])
    polygon('#ede7d8',[x-u*.23,y*.77,z+v*.23],[x,y,z],[x+u*.23,y*.77,z-v*.23])
  }
  for(const [x,z,size] of [[-4,1,4],[4,2,3],[5,1,4],[-6,2,5],[-2.8,-2,2],[3.4,-2,1.6],[-7,0,3],[7,0,4]]) {
    const dx=cos(rotation)*size*.24,dz=sin(rotation)*size*.24
    for(let j=0;j<3;j++){
      const base=size*.18*j, r=1-j*.18
      polygon(['#153638','#1d4846','#28605a'][j],[x-dx*r,base,z+dz*r],[x,base+size*.62,z],[x+dx*r,base,z-dz*r])
    }
  }
  for(let i=-6;i<=6;i++){
    const z=-3.4+Math.cos(i*3)*.23
    polygon('#b0965e',[i-.14,0,z],[i,.25,z],[i+.14,0,z])
  }
  const side = rotation>0 ? -1 : 1
  polygon('#e45e26',[side*1.45,0,-1.15],[0,2,-1.15],[0,2,1.15],[side*1.45,0,1.15])
  polygon('#ff9c47',[-1.45,0,-1.15],[0,2,-1.15],[1.45,0,-1.15])
  polygon('#713625',[-.68,0,-1.17],[0,1.63,-1.17],[.68,0,-1.17])
  for(const {color,pv} of polys.sort((a,b)=>b.d-a.d)) {
    ctx.beginPath()
    pv.forEach(([x,y])=>ctx.lineTo(x,y))
    ctx.closePath()
    ctx.fillStyle=color
    ctx.fill()
  }
}
