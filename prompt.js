let db = window.GAME_DB
const option = (settings, key) => db.groups[key][2][settings[key]]
const number = n => String(n).padStart(2, '0')
const cutTitle = (cut, index) => cut.name || db.unit+' ' + number(index + 1)
function instructionsForChecks(s,english,sound){
  return Object.entries(db.checks)
    .filter(([tab])=>(tab===soundTab)===sound)
    .flatMap(([,group])=>Object.entries(group).filter(([key])=>s[key]).map(([,item])=>item[english?2:1]))
    .join(' ')
}
function soundInstructions(s,english){
  if(s.silent)return db.checks[soundTab].silent[english?2:1]
  const lang=english?2:1
  const tones=Object.entries(db.sound.sliders)
    .filter(([key])=>s[key]&&!(s.noMusic&&key==='music'))
    .map(([key,levels])=>levels[lang][s[key]-1])
  const old=Object.entries(db.legacySound).filter(([key])=>s[key]&&!(key==='score'&&s.noMusic))
    .map(([key,values])=>values[s[key]][lang])
  const mix=[...tones,...old].join(', ')
  return [mix&&mix.replace(/\.$/,'')+'.',s.flow&&db.sound.flow[s.flow-1][lang],instructionsForChecks(s,english,true)].filter(Boolean).join(' ')
}
function promptFor(cut, english, library=[], photos=[]) {
  const s = cut.settings
  const spec = key => option(s,key)[0]
  const instruction = key => option(s,key)[english ? 3 : 2]
  const describe = keys => keys.map(instruction).filter(Boolean).join(', ')
  const {texts,records}=cutRecords(cut,library)
  const context=records.map(r=>{
    const ref=photos.find(photo=>photo.id===r.id)
    const note=ref?(english?'Refer to attached image ':'첨부 이미지 ')+ref.filename+(english?'':' 참조'):''
    return [db.recordTypes[r.kind][english?1:0]+' · '+r.name,note,r.description].filter(Boolean).join(' — ')
  })
  const details = db.fields.map(([,ko,,, ,en],i) => {
    const value = texts[i]
    return value && (english ? en : ko) + ': ' + value
  })
  const camera = english
    ? 'Frame ' + instruction('shot') + ' ' + instruction('angle') + '.'
    : instruction('angle') + ' ' + instruction('shot') + '으로 촬영한다.'
  const lens = instruction('lens')
  const optional = key => s[key] ? instruction(key) : ''
  const grade = s.lut ? optional('lut')+' ('+db.cinema.strengths[s.strength][english?1:0]+')' : describe(['color','contrast'])
  const finish = [grade,!s.cineLight && instruction('light'),optional('texture')].filter(Boolean).join(', ')
  if(isImage()){
    const visual=describe(['style','purpose'])
    const frame=describe(['shot','angle','lens','optics'])
    return [
      visual+'.', ...context, ...details.slice(0,4),
      [frame+'.',instruction('composition'),instruction('depth'),instruction('detail'),instruction('backdrop'),instruction('margin')].filter(Boolean).join(' '),
      [finish+'.',optional('cineLight'),optional('finish')].filter(Boolean).join(' '),
      instructionsForChecks(s,english,false), details[4],details[5],
      spec('ratio')+' · '+imageSize(s)
    ].filter(Boolean).join('\n')
  }
  const audio = soundInstructions(s,english)
  const path = optional('cameraPath') || instruction('motion')
  const optics = optional('optics')
  const look = english
    ? 'Visual treatment: ' + finish + '.'
    : finish + ' 효과를 적용한다.'
  return [
    ...context,
    ...details.slice(0,3),
    [camera,instruction('composition'),path,lens && (english ? 'Use a ' + lens + '.' : lens + '를 사용한다.'),instruction('depth'),optics && optics+'.',optional('shutter'),optional('blocking')].filter(Boolean).join(' '),
    [english ? 'Style: ' + instruction('style') + '.' : instruction('style') + ' 스타일.',look,instruction('direction'),instruction('tempo')].join(' '),
    [optional('cineLight'),optional('finish'),!(s.silent&&s.transition===4)&&optional('transition')].filter(Boolean).join(' '),
    instructionsForChecks(s,english,false),
    ...details.slice(3,5),
    audio && (english?'Sound design: ':'사운드 연출: ')+audio,
    details[5],
    [s.duration + (english ? ' seconds' : '초'),spec('ratio'),spec('resolution'),spec('fps')].join(' · ')
  ].filter(Boolean).join('\n')
}
function compose(list, english, library=[],photos=usedPhotos(list,library)) {
  if(isImage())return list.map((cut,i)=>{
    const title=cut.name||(english?'Image ':'이미지 ')+number(i+1)
    return (list.length>1?'['+title+']\n':'')+promptFor(cut,english,library,photos)
  }).join('\n\n')
  if(list.length === 1) return promptFor(list[0],english,library,photos)
  let time = 0
  return list.map((cut,i) => {
    const start = time
    time += cut.settings.duration
    const title = english && !cut.name ? 'Shot ' + number(i+1) : cutTitle(cut,i)
    return '[' + title + ' | ' + start + '–' + time + 's]\n' + promptFor(cut,english,library,photos)
  }).join('\n\n')
}
