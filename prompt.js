const db = window.GAME_DB
const option = (settings, key) => db.groups[key][2][settings[key]]
const number = n => String(n).padStart(2, '0')
const cutTitle = (cut, index) => cut.name || '컷 ' + number(index + 1)
function promptFor(cut, english) {
  const s = cut.settings
  const spec = key => option(s,key)[0]
  const instruction = key => option(s,key)[english ? 3 : 2]
  const describe = keys => keys.map(instruction).filter(Boolean).join(', ')
  const details = db.fields.map(([key,ko,,, ,en]) => {
    const value = cut.text[key]?.trim()
    return value && (english ? en : ko) + ': ' + value
  })
  const camera = english
    ? 'Frame ' + instruction('shot') + ' ' + instruction('angle') + '.'
    : instruction('angle') + ' ' + instruction('shot') + '으로 촬영한다.'
  const lens = instruction('lens')
  const optional = key => s[key] ? instruction(key) : ''
  const grade = s.lut ? optional('lut')+' ('+db.cinema.strengths[s.strength][english?1:0]+')' : describe(['color','contrast'])
  const finish = [grade,!s.cineLight && instruction('light'),optional('texture')].filter(Boolean).join(', ')
  const audio = db.cinema.audio.map(optional).filter(Boolean).join(', ')
  const path = optional('cameraPath') || instruction('motion')
  const optics = optional('optics')
  const look = english
    ? 'Visual treatment: ' + finish + '.'
    : finish + ' 효과를 적용한다.'
  return [
    ...details.slice(0,3),
    [camera,instruction('composition'),path,lens && (english ? 'Use a ' + lens + '.' : lens + '를 사용한다.'),instruction('depth'),optics && optics+'.',optional('shutter'),optional('blocking')].filter(Boolean).join(' '),
    [english ? 'Style: ' + instruction('style') + '.' : instruction('style') + ' 스타일.',look,instruction('direction'),instruction('tempo')].join(' '),
    [optional('cineLight'),optional('finish'),optional('transition')].filter(Boolean).join(' '),
    ...details.slice(3,5),
    [audio && (english?'Sound design: ':'사운드 연출: ')+audio+'.',optional('mix')].filter(Boolean).join(' '),
    details[5],
    [s.duration + (english ? ' seconds' : '초'),spec('ratio'),spec('resolution'),spec('fps')].join(' · ')
  ].filter(Boolean).join('\n')
}
function compose(list, english) {
  if(list.length === 1) return promptFor(list[0],english)
  let time = 0
  return list.map((cut,i) => {
    const start = time
    time += cut.settings.duration
    const title = english && !cut.name ? 'Shot ' + number(i+1) : cutTitle(cut,i)
    return '[' + title + ' | ' + start + '–' + time + 's]\n' + promptFor(cut,english)
  }).join('\n\n')
}
