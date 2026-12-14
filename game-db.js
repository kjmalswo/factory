// 각 선택지는 화면 이름, 쉬운 설명, 한국어·영어 연출 지시, 예시 자료 순서로 구성합니다.
window.GAME_DB = {
  tabs: [
    ['camera','카메라',['shot','angle','motion','composition','lens','depth']],
    ['palette','색감 · 조명',['color','light','contrast']],
    ['clapperboard','연출 스타일',['style','direction','tempo']],
    ['settings-2','영상 규격',['ratio','resolution','fps','duration']]
  ],
  defaults: {shot:1,angle:0,motion:0,composition:0,lens:0,depth:0,color:0,light:0,contrast:0,style:0,direction:0,tempo:0,ratio:0,resolution:1,fps:0,duration:5},
  groups: {
    shot:['샷 크기','화면에 피사체를 얼마나 크게 담을지 정해요. 장소를 소개할 때는 넓게, 감정을 보여줄 때는 가까이 담아 보세요.',[
      ['와이드 샷','배경과 인물 전체','풍경과 피사체 전체를 넓게 담는 와이드 샷','a wide shot establishing the subject in its surroundings','shot-0'],
      ['미디엄 샷','허리 위 상반신','허리 위와 몸짓을 담는 미디엄 샷','a medium shot framing the subject from the waist up','shot-1'],
      ['클로즈업','얼굴과 표정 중심','표정을 강조하는 얼굴 클로즈업','a facial close-up emphasizing expression','shot-2'],
      ['익스트림 클로즈업','눈 등 세밀한 부분','작은 디테일로 화면을 채우는 익스트림 클로즈업','an extreme close-up filling the frame with a fine detail','shot-3']
    ]],
    angle:['카메라 앵글','카메라가 피사체를 바라보는 높이와 방향이에요. 아래에서 보면 웅장하고 위에서 보면 작고 여려 보여요.',[
      ['아이 레벨','눈높이에서 자연스럽게','시선과 같은 눈높이에서','at eye level','shot-1'],
      ['로우 앵글','아래에서 올려다보기','아래에서 위로 올려다보며','from a low angle looking up','angle-0'],
      ['하이 앵글','위에서 내려다보기','높은 곳에서 비스듬히 내려다보며','from a high angle looking down','angle-1'],
      ['탑 뷰','수직으로 내려다보기','바로 위에서 수직으로 내려다보며','from directly overhead, looking straight down','angle-2']
    ]],
    motion:['카메라 무빙','장면이 진행되는 동안 시선이 어떻게 움직이는지 정해요. 선택 후 무빙 예시에서 카메라 이동을 재생해 보세요.',[
      ['고정','움직임 없음','카메라는 삼각대에 고정해 구도를 유지한다.','Keep the camera locked on a tripod.','video'],
      ['팬','좌우 회전','카메라 위치는 고정하고 왼쪽에서 오른쪽으로 부드럽게 돌린다.','Pan smoothly from left to right from a fixed position.','move-horizontal'],
      ['틸트','상하 회전','카메라 위치는 고정하고 아래에서 위로 천천히 기울인다.','Tilt up slowly from a fixed position.','move-vertical'],
      ['돌리 인','다가가기','피사체를 향해 카메라를 천천히 전진시킨다.','Dolly slowly toward the subject.','zoom-in'],
      ['돌리 아웃','멀어지기','카메라가 천천히 뒤로 빠지며 주변을 드러낸다.','Dolly back gradually to reveal the surroundings.','zoom-out'],
      ['오빗','주변을 돌기','피사체를 계속 바라보며 원호를 따라 부드럽게 이동한다.','Orbit the subject in a smooth arc, keeping it in view.','rotate-cw']
    ]],
    composition:['화면 구도','화면 속 주인공의 위치와 여백을 정해요. 움직이거나 바라보는 쪽에 공간을 두면 자연스러워요.',[
      ['중앙 구도','시선 집중','피사체를 중앙에 배치한다.','Place the subject centrally.','shot-1'],
      ['삼분할 구도','교차점에 배치','피사체를 왼쪽 삼분할선에 배치한다.','Align the subject with the left third.','shot-0'],
      ['여백 구도','넓은 빈 공간','주변에 비어 있는 공간을 넓게 남긴다.','Leave ample negative space.','shot-0'],
      ['더치 앵글','기울어진 수평선','화면을 비스듬하게 기울여 긴장감을 준다.','Roll the frame to a Dutch angle for tension.','angle-3']
    ]],
    lens:['렌즈','같은 거리에서 초점거리가 길수록 담기는 범위가 좁아져요. 예시는 화각 차이를 보여 줍니다.',[
      ['자동','장면에 맞게','','','aperture'],
      ['24mm 광각','넓은 시야','24mm 광각 렌즈','24mm wide-angle lens','shot-0'],
      ['50mm 표준','자연스러운 시야','50mm 표준 렌즈','50mm normal lens','shot-1'],
      ['85mm 망원','좁은 시야','85mm 단망원 렌즈','85mm short telephoto lens','shot-2']
    ]],
    depth:['초점과 심도','심도는 선명해 보이는 거리의 범위예요. 얕으면 배경이 흐려지고 깊으면 멀리 있는 풍경도 선명해져요.',[
      ['자동','장면에 맞게','','','focus'],
      ['얕은 심도','배경은 흐릿하게','피사체에만 초점을 맞추고 배경을 부드럽게 흐린다.','Use shallow focus with soft background bokeh.','shot-2'],
      ['깊은 심도','배경까지 선명하게','전경부터 배경까지 선명하게 담는다.','Keep foreground and background sharp in deep focus.','shot-0'],
      ['랙 포커스','초점 옮기기','초점을 앞쪽 피사체에서 먼 배경으로 천천히 옮긴다.','Rack focus slowly from the subject to the background.','scan-eye']
    ]],
    color:['색감','한 장면을 여러 톤으로 비교해 보세요. 차가운 색은 거리감을, 따뜻한 색은 친밀함을 표현하기 좋아요.',[
      ['내추럴','자연스러운 색','자연스러운 색 재현','true-to-life colors','none'],
      ['웜 톤','포근한 황금빛','따뜻한 황금빛 색조','warm amber tones','sepia(.38) saturate(1.42)'],
      ['쿨 톤','차분한 푸른빛','푸른 기운의 차가운 색조','cool blue tones','saturate(.75) hue-rotate(-12deg)'],
      ['흑백','명암에 집중','무채색 흑백','black and white','grayscale(1)'],
      ['틸 앤 오렌지','청록과 주황의 대비','청록빛 그림자와 주황빛 하이라이트','teal shadows and orange highlights','saturate(1.75) contrast(1.13)'],
      ['빈티지','빛바랜 필름','색이 바래고 그림자가 들뜬 빈티지 필름','faded vintage film with lifted blacks','sepia(.48) contrast(.78)'],
      ['파스텔','연하고 부드럽게','채도가 낮은 밝은 파스텔 색조','soft pale pastels','brightness(1.32) saturate(.64) contrast(.8)'],
      ['비비드','선명한 원색','생생한 고채도 색상','vivid saturated colors','saturate(2.15)']
    ]],
    light:['조명','빛이 오는 방향과 부드러움을 선택해요. 같은 표정도 얼굴의 그림자에 따라 다르게 보여요.',[
      ['자연광','있는 그대로','주변의 자연광','natural available light','none'],
      ['소프트 라이트','부드러운 확산광','넓게 퍼지는 부드러운 조명','soft diffuse lighting','brightness(1.18) contrast(.78)'],
      ['역광','윤곽을 강조','뒤에서 비추는 강한 윤곽광','strong rim lighting from behind','brightness(.74) contrast(1.36)'],
      ['사이드 라이트','입체적인 옆빛','한쪽 측면에서 들어오는 빛','directional side light','contrast(1.2)']
    ]],
    contrast:['명암 대비','밝은 곳과 어두운 곳의 차이예요. 대비가 크면 극적이고 작으면 부드러워요.',[
      ['보통','균형 있는 명암','','','none'],
      ['낮은 대비','부드러운 경계','부드러운 저대비','low contrast','contrast(.67)'],
      ['높은 대비','극적인 명암','강한 명암 대비','high contrast','contrast(1.55)']
    ]],
    style:['표현 방식','실제 촬영이나 애니메이션처럼 화면을 구성할 매체와 질감을 정해요.',[
      ['실사','실제 촬영 질감','사실적인 실사 영상','photorealistic live action','shot-1'],
      ['2D 애니메이션','손으로 그린 선','손으로 그린 2D 셀 애니메이션','hand-drawn 2D cel animation','style-0'],
      ['3D 애니메이션','입체적인 캐릭터','입체적이고 부드러운 3D 애니메이션','stylized 3D animation with soft forms','style-1'],
      ['스톱 모션','수공예 질감','펠트 인형과 미니어처를 사용한 스톱 모션','felt puppet stop motion with miniature sets','style-2'],
      ['수채화','번지는 물감','종이에 물감이 번지는 수채화 애니메이션','animated watercolor washes on textured paper','style-3']
    ]],
    direction:['연출 방식','이야기를 보여주는 방식을 골라 보세요. 같은 행동도 호흡과 동선에 따라 전달되는 의미가 달라져요.',[
      ['시네마틱','영화처럼 섬세하게','영화처럼 동선과 시선의 변화를 섬세하게 연출한다.','Use cinematic staging and carefully motivated shifts of attention.','film'],
      ['다큐멘터리','있는 그대로 관찰','연출을 의식하지 않는 일상의 자연스러운 반응을 관찰한다.','Observe candid reactions with documentary realism.','eye'],
      ['광고','핵심 특징을 강조','핵심 특징이 돋보이도록 동선을 간결하고 정교하게 연출한다.','Use precise commercial staging that highlights key features.','sparkles'],
      ['뮤직비디오','박자와 동작을 연결','리듬에 맞춰 몸짓과 동선을 안무처럼 연출한다.','Choreograph movement to the beat in a music video style.','music']
    ]],
    tempo:['시간 연출','영상 속 사건이 진행되는 속도예요. 초당 표시하는 이미지 수인 FPS와는 구분해 주세요.',[
      ['실시간','자연스러운 속도','실제 속도로 재생한다.','Play at natural speed.','clock-3'],
      ['슬로 모션','찰나를 길게','순간적인 움직임을 슬로 모션으로 길게 보여준다.','Stretch the moment in slow motion.','timer'],
      ['타임랩스','긴 시간을 압축','긴 시간의 변화를 타임랩스로 압축한다.','Compress a long passage of time into a time-lapse.','gauge']
    ]],
    ratio:['화면 비율','가로와 세로 길이의 비율이에요. 가로 영상은 16:9, 스마트폰 전체 화면은 9:16이 잘 맞아요.',[
      ['16:9','유튜브 · 가로'],['9:16','쇼츠 · 릴스'],['1:1','정사각형'],['4:3','클래식 TV'],['4:5','세로 피드'],['21:9','와이드 영화']
    ]],
    resolution:['해상도','화면의 픽셀 수예요. 같은 크기라면 픽셀이 많을수록 작은 디테일이 잘 보여요. 격자 밀도는 차이를 보여 주는 예시예요.',[
      ['720p','HD · 가벼운 시안'],['1080p','Full HD · 일반 영상'],['4K','UHD · 정밀 묘사']
    ]],
    fps:['프레임 레이트 (FPS)','1초에 보이는 정지 화면 수예요. 같은 시간 동안 점이 얼마나 부드럽게 이동하는지 비교해 보세요. 실제 표현은 화면 주사율에 따라 달라요.',[
      ['24 fps','영화 같은 움직임'],['30 fps','일반적인 영상'],['60 fps','부드러운 스포츠 영상']
    ]],
    duration:['영상 길이','한 컷의 길이를 초 단위로 정해요. 5초 내외의 짧은 컷에는 주된 행동 하나를 담는 것이 좋아요.',[3,5,8,10,15]]
  },
  fields:[
    ['subject','피사체와 행동','person-standing','누가 무엇을 하나요?','주황색 재킷을 입은 여행자가 걸음을 멈추고 먼 산을 바라본다.','Subject and action'],
    ['setting','배경과 환경','map-pin','시간, 장소, 날씨 등을 묘사해 주세요.','해가 지는 산속 호수. 산등성이에 눈이 남아 있고 바람에 잔물결이 인다.','Setting'],
    ['mood','분위기','wind','장면에서 느껴지는 감정이나 분위기','긴 여정 끝의 고요함과 벅찬 감동','Mood'],
    ['dialogue','대사','message-square-text','화자와 대사를 원하는 언어로 입력하세요.','여행자 (작게 속삭이며) “드디어 도착했어.”','Dialogue, spoken verbatim'],
    ['audio','사운드와 음악','audio-lines','배경음악, 효과음, 주변 소리','바람 소리와 잔잔한 물결, 점점 커지는 피아노 선율','Sound and music'],
    ['exclude','제외할 요소','ban','예: 자막, 로고, 흔들림','텍스트, 로고, 의상 변화','Avoid']
  ],
  presets:[
    ['여행 영화',{shot:0,motion:1,color:4,depth:2,ratio:5,duration:8}],
    ['세로형 인물 영상',{shot:2,depth:1,motion:3,ratio:1,light:1,fps:1}],
    ['제품 광고',{shot:2,motion:5,direction:2,light:3,resolution:2}],
    ['일상 다큐멘터리',{direction:1,ratio:3,color:5,duration:10}]
  ],
  guide:[
    ['카메라와 영상 설정 선택','사진과 설명을 비교해 원하는 옵션을 선택하세요. 제목 옆의 ⓘ를 누르면 용어 설명을 볼 수 있어요. 무빙 예시에서는 카메라 움직임을 비교할 수 있어요.'],
    ['미리보기 읽는 법','미리보기는 선택한 항목을 설명하는 참고 이미지예요. 샷 크기, 앵글, 구도, 렌즈, 심도, 표현 방식은 마지막으로 고른 예시를 기준으로 표시해요. 비율과 색감 효과는 함께 적용돼요. 입력한 글로 영상을 생성하지 않아요.'],
    ['장면 설명 작성','누가, 어디서, 무엇을 하는지 적고 대사와 소리를 더해 보세요. 빈 항목은 프롬프트에서 빠져요. 예시 채우기는 비어 있는 칸만 채워요.'],
    ['여러 컷 만들기','컷 추가는 촬영 설정만, 컷 복제는 설명까지 복사해요. 컷 이름 옆의 더보기에서 순서를 바꾸거나 삭제할 수 있어요. 프리셋에는 촬영 설정만 저장돼요.'],
    ['프롬프트 사용','프롬프트 만들기에서 현재 컷이나 전체 컷을 골라 복사하세요. 영어 모드에서도 직접 쓴 내용과 대사는 유지돼요. 모델에 따라 영상 규격과 소리는 생성 도구에서 따로 설정해야 해요.'],
    ['저장 위치','이 브라우저에 자동 저장돼요. 기기를 옮기거나 브라우저 데이터를 지우기 전에 전체 내보내기에서 프로젝트 파일을 내려받으세요. 프로젝트 이름을 누르면 파일을 열 수 있어요.']
  ]
}
