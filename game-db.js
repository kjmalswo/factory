// 각 선택지는 화면 이름, 쉬운 설명, 한국어·영어 연출 지시, 예시 자료 순서로 구성합니다.
window.GAME_DB = {
  tabs: [
    ['camera','카메라',['shot','angle','motion','composition','lens','depth']],
    ['palette','색감 · 조명',['color','light','contrast']],
    ['clapperboard','연출 스타일',['style','direction','tempo']],
    ['settings-2','영상 규격',['ratio','resolution','fps','duration']],
    ['film','시네마틱',[]]
  ],
  waveforms:{
    heart:[81, 65, 55, 9, 7, 44, 87, 64, 13, 7, 6, 89, 70, 21, 8, 6, 85, 67, 39, 8, 7, 67, 73, 66, 11, 7, 6, 91, 39, 9],
    impact:[91, 79, 64, 54, 41, 32, 26, 21, 17, 14, 12, 10, 9, 8, 8, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
    piano:[65, 68, 67, 88, 89, 57, 69, 79, 58, 39, 60, 82, 71, 64, 49, 53, 91, 70, 60, 82, 76, 80, 89, 73, 64, 51, 41, 32, 19, 10],
    rain:[53, 78, 58, 73, 77, 79, 67, 82, 68, 69, 71, 68, 70, 91, 80, 68, 79, 69, 71, 67, 65, 70, 73, 70, 72, 72, 68, 69, 42, 19],
    riser:[6, 6, 7, 8, 9, 11, 13, 16, 18, 22, 26, 29, 34, 38, 42, 48, 55, 58, 61, 68, 76, 79, 84, 91, 40, 22, 16, 11, 8, 6],
    steps:[6, 61, 61, 25, 14, 72, 54, 23, 14, 77, 52, 20, 12, 78, 51, 18, 13, 91, 42, 18, 12, 89, 33, 16, 66, 69, 29, 16, 40, 17],
    strings:[14, 26, 37, 44, 48, 52, 55, 59, 65, 69, 70, 72, 74, 76, 80, 82, 84, 86, 88, 88, 90, 89, 91, 87, 84, 81, 78, 73, 50, 22],
    surf:[83, 85, 83, 74, 67, 61, 60, 48, 43, 39, 36, 42, 45, 55, 63, 70, 78, 79, 85, 87, 91, 80, 80, 70, 62, 56, 44, 41, 23, 13],
    synth:[28, 37, 46, 46, 53, 59, 62, 70, 76, 81, 81, 79, 75, 65, 56, 64, 78, 89, 91, 87, 79, 66, 60, 57, 63, 66, 68, 65, 44, 20],
    tension:[75, 43, 84, 50, 77, 70, 67, 77, 39, 90, 49, 79, 51, 78, 59, 62, 83, 42, 91, 54, 87, 66, 86, 64, 68, 84, 45, 84, 37, 20],
    traffic:[70, 79, 80, 83, 79, 78, 91, 82, 84, 80, 83, 81, 78, 78, 81, 77, 76, 80, 81, 76, 82, 78, 79, 80, 78, 79, 79, 71, 51, 22],
    wind:[69, 72, 88, 88, 91, 87, 82, 88, 75, 66, 56, 48, 42, 37, 35, 39, 42, 53, 66, 71, 78, 87, 87, 89, 88, 89, 82, 72, 41, 17]
  },
  cinema: {
    pages:[
      ['aperture','렌즈 · 촬영',['optics','cineLight','shutter']],
      ['clapperboard','영화 기법',['cameraPath','blocking','transition']],
      ['palette','LUT · 후처리',['lut','texture','finish']],
      ['audio-lines','사운드',['score','ambience','foley','mix']]
    ],
    audio:['score','ambience','foley'],
    overrides:{cineLight:['light'],cameraPath:['motion'],lut:['color','contrast']},
    strengths:[['은은하게','subtle',.38],['보통','moderate',.7],['강하게','strong',1]],
    tips:[
      '렌즈와 조명은 마지막에 고른 예시를 보여줘요. 다시 누르면 선택이 해제돼요.',
      '무빙, 장면 연출, 컷 마무리를 하나씩 조합하세요. 특수 무빙은 기본 무빙을 대신해요.',
      'LUT를 선택하면 기본 색감과 대비 대신 이 색보정을 사용해요.',
      '재생 버튼으로 5초간 들어보세요. 카드를 선택하면 프롬프트에 담겨요.'
    ]
  },
  defaults: {optics:0,cineLight:0,shutter:0,cameraPath:0,blocking:0,transition:0,lut:0,strength:2,texture:0,finish:0,score:0,ambience:0,foley:0,mix:0,shot:1,angle:0,motion:0,composition:0,lens:0,depth:0,color:0,light:0,contrast:0,style:0,direction:0,tempo:0,ratio:0,resolution:1,fps:0,duration:5},
  groups: {
    optics:['시네마 렌즈','초점거리와 별개로 렌즈가 빛을 표현하는 방식을 골라요. 가로로 번지는 불빛과 배경의 흐린 빛망울을 비교해 보세요.',[null,
      ['구면 프라임','또렷한 윤곽과 원형 보케','현대식 구면 단렌즈의 높은 해상력과 둥근 보케','Modern spherical prime with crisp detail and circular bokeh','optic-0'],
      ['아나모픽','가로 빛줄기와 타원 보케','아나모픽 렌즈의 수평 플레어와 세로로 긴 타원형 보케','Anamorphic optics with horizontal flares and tall oval bokeh','optic-1'],
      ['빈티지 프라임','부드러운 빛 번짐','빈티지 단렌즈의 부드러운 윤곽과 따뜻한 베일 플레어','Vintage prime with gentle edge softness and warm veiling flare','optic-2'],
      ['페츠발','소용돌이치는 배경','페츠발 렌즈의 선명한 중심과 가장자리를 감싸는 회오리 보케','Petzval lens with a sharp center and swirling peripheral bokeh','optic-3']
    ]],
    cineLight:['영화 조명','얼굴의 밝은 면과 어두운 면이 어디서 갈리는지 살펴보세요. 선택하면 기본 조명 대신 이 조명을 사용해요.',[null,
      ['렘브란트','뺨 위의 작은 빛 삼각형','사선 위에서 주광을 비춰 어두운 뺨에 작은 빛의 삼각형을 남긴다.','Use a high side key to form a Rembrandt triangle on the shadow cheek.','keylight-0'],
      ['실루엣','윤곽만 남기는 역광','밝은 배경 앞에서 피사체를 어두운 실루엣으로 남긴다.','Expose for the bright background, leaving the subject in silhouette.','keylight-1'],
      ['네온 스플릿','양쪽에서 다른 색의 빛','청록과 자홍 네온을 양쪽에서 비춰 얼굴에 색의 경계를 만든다.','Split the face with opposing cyan and magenta neon sources.','keylight-2'],
      ['고보 조명','빛과 그림자로 무늬 만들기','블라인드 사이로 들어오는 좁은 빛줄기로 얼굴을 가로지른다.','Project narrow bands of light through blinds across the face.','keylight-3']
    ]],
    shutter:['셔터 각도','같은 FPS에서 각도가 작을수록 노출 시간이 짧아져 움직임의 잔상이 줄어요. 점의 꼬리는 잔상의 길이를 나타내요.',[null,
      ['45°','거칠고 끊기는 액션','45° 셔터로 동작을 날카롭고 분절되게 포착한다.','Use a 45° shutter for staccato action with minimal blur.'],
      ['90°','또렷한 빠른 동작','90° 셔터로 빠른 동작에 짧은 잔상을 남긴다.','Use a 90° shutter for crisp movement with short blur.'],
      ['180°','자연스러운 영화의 잔상','180° 셔터로 자연스러운 영화식 모션 블러를 남긴다.','Use a 180° shutter for natural cinematic motion blur.'],
      ['360°','길게 흐르는 잔상','360° 셔터로 움직임의 궤적을 길게 번지게 한다.','Use a 360° shutter for smeared trails of motion.']
    ]],
    cameraPath:['특수 카메라 무빙','피사체와 배경의 상대적인 움직임이 달라져요. 기본 카메라 무빙을 대신하며, 카메라 탭에서 무빙을 바꾸면 해제돼요.',[null,
      ['돌리 줌','크기는 유지하고 배경만 변화','카메라를 전진시키며 줌 아웃해 피사체 크기는 유지하고 배경의 원근을 변화시킨다.','Dolly forward while zooming out to keep subject size constant as perspective shifts behind it.','zoom-out'],
      ['스테디캠','흔들림 없는 동행','스테디캠으로 피사체의 이동을 따라 부드럽게 활주한다.','Glide alongside the moving subject with a stabilized Steadicam.','footprints'],
      ['핸드헬드','숨결처럼 미세한 흔들림','어깨에 멘 카메라로 호흡을 따라 미세하게 흔들리는 현장감을 살린다.','Use a shoulder-mounted handheld camera with subtle breathing motion.','waves'],
      ['크레인 리빌','높이 올라가 공간 공개','낮은 위치에서 크레인을 올려 피사체 너머의 공간을 드러낸다.','Crane up from a low position to reveal the space beyond the subject.','move-vertical']
    ]],
    blocking:['장면 연출','인물의 동선, 화면 밖 공간, 장면을 보여주는 순서로 이야기의 긴장과 여운을 조절해요.',[null,
      ['롱 테이크','끊김 없이 한 호흡으로','컷을 나누지 않고 동작의 시작과 끝을 하나의 연속 숏으로 담는다.','Hold one uninterrupted take from the beginning of the action to its end.','film'],
      ['프레임 인 프레임','문이나 창으로 시선 유도','문틀이나 창을 활용해 화면 속에 피사체를 감싸는 두 번째 프레임을 만든다.','Use an architectural opening to frame the subject within the frame.','frame'],
      ['오프스크린','화면 밖 단서로 긴장감','화면 밖 사건은 직접 보여주지 않고 인물의 시선과 반응으로 암시한다.','Imply an off-screen event through eye line and reaction without revealing its source.','eye'],
      ['전경 리빌','가려진 피사체가 드러남','전경의 물체가 시야를 스쳐 지나간 뒤 숨겨진 피사체가 보이게 한다.','Reveal the subject as a foreground obstruction passes out of view.','panel-left']
    ]],
    transition:['컷 마무리','이 컷의 끝에서 이어질 편집을 정해요. 여러 컷을 한 번에 출력할 때는 다음 컷과 연결해 보세요.',[null,
      ['매치 컷','비슷한 모양이나 동작 연결','끝 동작 또는 윤곽이 다음 장면의 첫 화면과 맞도록 매치 컷으로 연결한다.','Match the last gesture or shape to the opening of the next shot in a match cut.','copy'],
      ['디졸브','두 화면이 서서히 겹침','장면 끝에서 다음 화면으로 서서히 교차 디졸브한다.','Cross-dissolve into the next image at the end.','blend'],
      ['페이드 아웃','검은 화면으로 마무리','마지막에 서서히 검은 화면으로 페이드 아웃한다.','Gradually fade to black at the end.','moon'],
      ['L컷','다음 장면에도 소리 유지','화면을 먼저 전환하고 이 장면의 소리를 다음 장면 초반까지 이어 간다.','Use an L-cut, carrying the outgoing sound over the next image.','audio-lines']
    ]],
    lut:['LUT 색보정','LUT는 입력 색을 다른 색으로 바꾸는 변환표예요. 여기서는 채널별 색상 곡선으로 룩을 미리 보고, 프롬프트에는 색과 명암을 글로 설명해요. 기본 색감과 대비를 대신합니다.',[null,
      ['필름 프린트','짙은 검정과 꿀빛 피부','필름 프린트 룩, 깊은 검정과 꿀빛 피부색, 밝은 영역은 부드럽게 압축','Film print look with dense blacks, honey skin tones and soft highlight roll-off',[[.015,.22,.6,.88,.99],[.02,.2,.49,.76,.95],[.025,.16,.38,.64,.82],1.16]],
      ['블리치 바이패스','은빛 하이라이트와 저채도','블리치 바이패스 룩, 채도를 억제하고 짙은 그림자와 은빛 하이라이트를 강조','Bleach bypass with muted saturation, crushed shadows and silvery highlights',[[0,.11,.52,.89,1],[0,.12,.54,.9,1],[.01,.14,.55,.9,.99],.34]],
      ['데이 포 나이트','낮을 푸른 밤처럼','데이 포 나이트 룩, 노출을 낮추고 청색 달빛처럼 밝은 부분을 억제','Day-for-night grade with reduced exposure, restrained highlights and blue moonlight',[[0,.08,.2,.36,.58],[.025,.15,.29,.5,.68],[.095,.29,.52,.7,.92],.62]],
      ['매트 필름','색이 바랜 기억','바랜 필름 룩, 검정점을 높여 안개 낀 그림자와 연한 살구색 하이라이트를 표현','Faded matte film with lifted blacks, hazy shadows and pastel peach highlights',[[.16,.4,.64,.85,1],[.12,.32,.55,.77,.93],[.16,.32,.51,.7,.84],.74]],
      ['틸 · 앰버','청록 암부와 호박빛 광원','청록빛 그림자와 호박색 하이라이트를 나누고 피부색은 따뜻하게 유지','Split-tone with teal shadows, amber highlights and warm skin tones',[[0,.15,.57,.9,1],[.09,.36,.56,.77,.97],[.13,.39,.51,.66,.81],1.25]],
      ['네온 누아르','보라색 그림자와 분홍빛','네온 누아르 룩, 남보라 그림자와 선명한 분홍색 광원','Neon noir palette with indigo shadows and vibrant pink highlights',[[.06,.26,.67,.94,1],[0,.12,.37,.64,.9],[.16,.46,.71,.87,1],1.3]],
      ['사막의 열기','황토와 구릿빛','황토색 중간톤과 구릿빛 하이라이트로 뜨거운 공기를 표현','Sun-baked ochre midtones with copper highlights',[[.06,.42,.79,.97,1],[.02,.24,.54,.76,.95],[0,.09,.22,.45,.67],.95]],
      ['실버 누아르','선명한 흑백 대비','실버 누아르 흑백, 은염 사진 느낌의 또렷한 흑백 대비','Silver noir monochrome with rich blacks and bright silver whites',[[0,.14,.53,.86,1],[0,.14,.53,.86,1],[0,.14,.53,.86,1],0]]
    ]],
    texture:['필름 질감','필름의 입자 크기와 디지털 화면의 매끈함을 비교해요. 확대하면 차이가 더 잘 보여요.',[null,
      ['클린 디지털','입자 없이 매끈하게','입자 없는 깨끗한 디지털 질감','Clean digital finish without grain',0],
      ['35mm','고운 필름 입자','섬세한 35mm 필름 그레인','Fine 35mm film grain',1],
      ['16mm','눈에 띄는 거친 입자','거칠게 살아 있는 16mm 필름 그레인','Textured 16mm grain',2],
      ['슈퍼 8','큼직한 아날로그 입자','굵고 불규칙한 슈퍼 8 필름 입자','Coarse irregular Super 8 grain',3]
    ]],
    finish:['후처리 효과','강한 빛 주변이나 화면 가장자리가 어떻게 변하는지 살펴보세요.',[null,
      ['할레이션','밝은 경계에 붉은 빛','강한 광원의 가장자리에 붉은 할레이션을 더한다.','Add subtle red halation around bright edges.','halo'],
      ['블룸','광원이 부드럽게 번짐','하이라이트에 부드러운 블룸을 더한다.','Let highlights bloom gently.','bloom'],
      ['비네팅','모서리를 어둡게','화면 가장자리를 어둡게 눌러 시선을 모은다.','Add a soft dark vignette.','vignette'],
      ['디퓨전','몽환적인 안개 효과','확산 필터처럼 피부와 밝은 빛을 부드럽게 퍼뜨린다.','Soften skin and lights through a mist diffusion filter.','mist']
    ]],
    score:['영화 음악','장면의 감정을 이끌 음악을 골라요. 재생 아이콘을 눌러도 선택한 설정은 바뀌지 않아요.',[null,
      ['미니멀 피아노','잔잔한 여운','여백을 둔 미니멀 피아노 선율','Sparse piano motif with lingering pauses','piano'],
      ['스트링 스웰','감정이 차오르는 현악','현악 합주가 점차 부풀어 오르는 크레셴도','Gradually swelling orchestral strings','strings'],
      ['서스펜스','불안한 저음 반복','긴장감을 높이는 낮은 음의 오스티나토','Low pulsing ostinato building suspense','tension'],
      ['앰비언트 신스','공간을 채우는 전자음','공간을 채우는 신스 패드와 잔잔한 아르페지오','Spacious synth pads and soft arpeggios','synth']
    ]],
    ambience:['공간 환경음','장소가 느껴지도록 장면 전체에 깔리는 소리예요.',[null,
      ['빗소리','가까운 물방울','빗방울이 바닥을 두드리는 소리','Steady rain with close droplets','rain'],
      ['바람','스치는 공기','간헐적으로 세지는 바람 소리','Intermittent gusts of wind','wind'],
      ['파도','밀려오고 물러나는 물결','해안에서 밀려오고 부서지는 파도','Rolling surf washing ashore','surf'],
      ['도시 거리','멀리서 지나는 차량','멀리서 들리는 교통 소음과 간헐적인 경적','Distant traffic with an occasional horn','traffic']
    ]],
    foley:['효과음','동작에 맞추거나 중요한 순간을 강조하는 소리예요.',[null,
      ['발걸음','걸음에 맞춘 폴리','동작에 맞춘 질감 있는 발소리','Textured footsteps synchronized with movement','steps'],
      ['심장 박동','가까운 맥박','인물의 긴장을 드러내는 가까운 심장 박동','Close heartbeat conveying tension','heart'],
      ['저음 임팩트','장면의 정점에 한 번','결정적인 순간에 묵직하게 울리는 저음 타격','Single bass impact at the dramatic beat','impact'],
      ['라이저','점점 높아지는 긴장','절정으로 갈수록 음높이와 강도가 올라가는 라이저','Riser climbing in pitch and intensity toward the climax','riser']
    ]],
    mix:['사운드 믹싱','소리의 거리감과 우선순위를 지시해요. 미리듣기는 위 세 가지 음원만 합쳐서 들려줍니다.',[null,
      ['대사 중심','목소리가 선명하게','말할 때에는 배경음을 낮춰 대사가 또렷하게 들리게 한다.','Duck the background under speech for clear dialogue.','message-square-text'],
      ['밀착 수음','작은 숨소리까지','가까이서 녹음한 질감과 미세한 호흡을 강조한다.','Emphasize close-miked detail and subtle breathing.','audio-lines'],
      ['와이드 스테레오','좌우 공간을 넓게','주변 소리는 좌우로 넓게 펼치고 핵심 소리는 중앙에 둔다.','Spread ambience in wide stereo with the main sound centered.','move-horizontal'],
      ['공간 잔향','길게 울리는 소리','넓은 공간처럼 천천히 사라지는 잔향을 남긴다.','Let a spacious reverberant tail decay slowly.','waves']
    ]],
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
      ['16:9','유튜브 · 가로'],['9:16','쇼츠 · 릴스'],['1:1','정사각형'],['4:3','클래식 TV'],['4:5','세로 피드'],['21:9','와이드 영화'],['2.39:1','시네마스코프'],['1.85:1','극장 와이드']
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
    ['시네마틱 · 네온 스릴러',{optics:2,cineLight:3,shutter:2,cameraPath:1,blocking:3,lut:6,strength:1,texture:2,score:3,ambience:1,ratio:6}],
    ['시네마틱 · 회상 장면',{optics:3,cineLight:2,shutter:3,transition:2,lut:4,texture:3,finish:2,score:1,ambience:3,ratio:7}],
    ['여행 영화',{shot:0,motion:1,color:4,depth:2,ratio:5,duration:8}],
    ['세로형 인물 영상',{shot:2,depth:1,motion:3,ratio:1,light:1,fps:1}],
    ['제품 광고',{shot:2,motion:5,direction:2,light:3,resolution:2}],
    ['일상 다큐멘터리',{direction:1,ratio:3,color:5,duration:10}]
  ],
  guide:[
    ['카메라와 영상 설정 선택','사진과 설명을 비교해 원하는 옵션을 선택하세요. 제목 옆의 ⓘ를 누르면 용어 설명을 볼 수 있어요. 무빙 예시에서는 카메라 움직임을 비교할 수 있어요.'],
    ['미리보기 읽는 법','미리보기는 선택한 항목을 설명하는 참고 이미지예요. 샷 크기, 앵글, 구도, 렌즈, 심도, 표현 방식은 마지막으로 고른 예시를 기준으로 표시해요. 비율과 색감 효과는 함께 적용돼요. 입력한 글로 영상을 생성하지 않아요.'],
    ['시네마틱 설정','시네마틱 탭에서 원하는 카드만 골라요. 한 번 더 누르면 해제돼요. 특수 무빙, 영화 조명, LUT는 대응하는 기본 설정보다 우선하며 기본 설정을 변경하면 해당 특수 효과가 해제돼요. 색보정은 참고 이미지에 적용되며 LUT 파일을 내보내지 않아요. 사운드는 5초 합성 예시로 제공되며 프롬프트에는 소리의 특징을 글로 담아요.'],
    ['장면 설명 작성','누가, 어디서, 무엇을 하는지 적고 대사와 소리를 더해 보세요. 빈 항목은 프롬프트에서 빠져요. 예시 채우기는 비어 있는 칸만 채워요.'],
    ['여러 컷 만들기','컷 추가는 촬영 설정만, 컷 복제는 설명까지 복사해요. 컷 이름 옆의 더보기에서 순서를 바꾸거나 삭제할 수 있어요. 프리셋에는 촬영 설정만 저장돼요.'],
    ['프롬프트 사용','프롬프트 만들기에서 현재 컷이나 전체 컷을 골라 복사하세요. 영어 모드에서도 직접 쓴 내용과 대사는 유지돼요. 모델에 따라 영상 규격과 소리는 생성 도구에서 따로 설정해야 해요.'],
    ['저장 위치','이 브라우저에 자동 저장돼요. 기기를 옮기거나 브라우저 데이터를 지우기 전에 전체 내보내기에서 프로젝트 파일을 내려받으세요. 프로젝트 이름을 누르면 파일을 열 수 있어요.']
  ]
}
