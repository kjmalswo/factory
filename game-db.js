// 각 선택지는 화면 이름, 쉬운 설명, 한국어·영어 연출 지시, 예시 자료 순서로 구성합니다.
window.GAME_DB = {
  tabs: [
    ['camera','카메라',['shot','angle','motion','cameraPath','composition','lens','optics','depth','shutter']],
    ['palette','색감 · 조명',['color','contrast','lut','light','cineLight','texture','finish']],
    ['clapperboard','연출 스타일',['style','direction','blocking','tempo','transition']],
    ['settings-2','영상 규격',['ratio','resolution','fps','duration']],
    ['audio-lines','사운드',[]]
  ],
  cinema: {
    keys:['optics','cineLight','shutter','cameraPath','blocking','transition','lut','texture','finish'],
    overrides:{cineLight:['light'],cameraPath:['motion'],lut:['color','contrast']},
    strengths:[['은은하게','subtle',.38],['보통','moderate',.7],['강하게','strong',1]]
  },
  checks:{
    camera:{
      horizon:['수평 유지','카메라의 수평을 유지한다.','Keep the horizon level.'],
      noZoom:['줌 금지','촬영 중 렌즈의 초점거리를 고정한다.','Keep the focal length fixed throughout.']
    },
    palette:{
      exposure:['노출 고정','컷 안에서 자동 노출 변화를 막는다.','Lock exposure throughout the shot.'],
      whiteBalance:['화이트 밸런스 고정','화이트 밸런스를 일정하게 유지한다.','Lock white balance throughout the shot.'],
      noFlicker:['깜빡임 방지','조명과 화면의 불필요한 깜빡임을 억제한다.','Prevent unintended lighting flicker.']
    },
    clapperboard:{
      identity:['인물 외형 유지','얼굴과 신체 특징을 일관되게 유지한다.','Maintain consistent facial features and body proportions.'],
      costume:['의상 유지','의상과 소품의 형태와 색상을 유지한다.','Preserve wardrobe and prop shapes and colors.']
    },
    'settings-2':{
      noCaptions:['자막 제외','화면에 자막을 넣지 않는다.','Do not add subtitles.'],
      noLogo:['로고 제외','화면에 로고나 워터마크를 추가하지 않는다.','Do not add logos or watermarks.'],
      noBars:['검은 여백 제외','검은 여백 없이 지정한 화면 비율을 가득 채운다.','Fill the requested frame without black bars.']
    },
    'audio-lines':{
      silent:['전체 무음','대사, 음악, 환경음, 효과음 없이 완전한 무음으로 만든다.','Keep the entire shot silent, with no dialogue, music, ambience or effects.'],
      noMusic:['배경음악 제외','배경음악은 넣지 않는다.','Use no background score.'],
      duck:['대사 우선','말하는 동안 배경음을 낮춰 대사를 또렷하게 전달한다.','Duck the background under speech to preserve intelligibility.'],
      sync:['동작과 소리 동기화','접촉과 움직임이 일어나는 순간에 효과음을 맞춘다.','Sync effects precisely to on-screen movement and contact.'],
      clean:['잡음 제거','의도하지 않은 잡음과 전기적 웅웅거림을 제거한다.','Remove unintended hiss and electrical hum.']
    }
  },
  sound:{
    sections:[
      ['sliders-horizontal','음색과 질감',['warmth','brightness','bass','textureSound']],
      ['waves','공간과 거리',['distance','width','reverb','depthSound']],
      ['gauge','리듬과 강약',['pace','density','dynamics','attack']],
      ['audio-lines','소리의 비중',['voice','music','environment','effects']]
    ],
    flow:[
      ['일정하게','처음부터 끝까지 고른 강도를 유지한다.','Hold a steady intensity throughout.','M0 22 H120'],
      ['점점 고조','낮은 강도로 시작해 마지막 순간까지 점차 고조시킨다.','Build gradually from a quiet opening to a peak at the end.','M0 36 C50 36 87 28 120 6'],
      ['정점 후 여운','중간에 정점을 찍고 소리가 서서히 잦아들게 한다.','Peak midway, then taper into a lingering tail.','M0 36 Q37 34 58 5 Q70 33 120 36'],
      ['갑자기 정적','긴장감을 쌓다가 끝나기 직전 소리를 끊어 정적을 남긴다.','Build tension and cut abruptly to silence just before the end.','M0 31 Q55 29 92 6 V39 H120']
    ],
    // 슬라이더 이름, 한국어 5단계, 영어 5단계
    sliders:{
      warmth:['온도감',['차갑고 금속적인 음색','서늘한 음색','중립적인 음색','온기 있는 음색','포근하고 둥근 음색'],['icy metallic tone','cool timbre','neutral timbre','warm timbre','lush rounded warmth']],
      brightness:['밝기',['고역이 묻힌 어두운 소리','차분한 고역','균형 잡힌 고역','밝고 맑은 고역','반짝이는 고역'],['dark rolled-off highs','restrained treble','balanced highs','clear bright highs','sparkling treble']],
      bass:['저음의 무게',['얇고 가벼운 저음','절제된 저음','고른 저음','묵직한 저음','몸에 울리는 극저음'],['thin low end','restrained bass','balanced bass','weighty bass','deep tactile sub-bass']],
      textureSound:['질감',['매끈한 질감','부드러운 질감','자연스러운 질감','입자가 느껴지는 질감','거칠게 갈라지는 질감'],['silky smooth texture','soft texture','natural texture','audible grain','gritty fractured texture']],
      distance:['청취 거리',['귀에 닿을 듯 가까이','바로 앞에서','중간 거리에서','멀리 떨어져서','아득한 원경에서'],['intimate ear-close perspective','close foreground perspective','mid-distance perspective','distant perspective','far on the horizon']],
      width:['좌우 폭',['중앙에 모인 모노','좁은 스테레오','자연스러운 좌우 폭','넓게 펼친 스테레오','양옆을 감싸는 공간감'],['centered mono image','narrow stereo','natural stereo width','wide stereo','enveloping stereo field']],
      reverb:['잔향 길이',['잔향 없이 건조하게','짧은 잔향','적당한 잔향','길게 남는 잔향','아주 긴 잔향'],['dry with no reverb','short decay','moderate reverb','long decay','very long reverb tail']],
      depthSound:['앞뒤 분리',['한 평면에 모인 소리','얕은 공간감','자연스러운 깊이','전경과 배경이 뚜렷하게','여러 겹의 깊은 공간감'],['single flat sound plane','shallow depth','natural spatial depth','distinct foreground and background','deeply layered spatial planes']],
      pace:['리듬 속도',['매우 느린 호흡','느긋한 리듬','보통 속도의 리듬','빠른 리듬','몰아치는 빠른 박동'],['very slow pacing','unhurried pulse','moderate pulse','brisk rhythm','rapid urgent pulse']],
      density:['소리의 밀도',['여백이 많은 최소 구성','드문드문 놓인 소리','적당한 소리의 밀도','촘촘히 겹친 소리','빈틈없이 빽빽한 소리'],['minimal layers with ample space','sparse layers','moderate density','densely layered texture','very dense overlapping layers']],
      dynamics:['강약 차이',['거의 일정한 음량','작은 강약 차이','자연스러운 강약','뚜렷한 강약 대비','극적인 음량 대비'],['nearly level volume','narrow dynamics','natural dynamics','strong dynamic contrast','dramatic dynamic range']],
      attack:['소리의 시작',['천천히 스며드는 시작','부드러운 시작','자연스러운 시작','또렷한 타격감','날카롭고 즉각적인 시작'],['gradual swells','soft attacks','natural attacks','defined transients','sharp immediate attacks']],
      voice:['목소리',['아주 작은 목소리','뒤로 물러난 목소리','균형 잡힌 목소리','또렷한 목소리','목소리를 전면에'],['very quiet vocals','recessed vocals','balanced vocals','clear vocals','upfront vocals']],
      music:['배경음악',['희미한 배경음악','절제된 배경음악','균형 잡힌 배경음악','존재감 있는 음악','음악을 전면에'],['barely audible score','subdued score','balanced score','prominent score','music in the foreground']],
      environment:['환경음',['희미한 환경음','낮게 깔리는 환경음','균형 잡힌 환경음','선명한 환경음','환경음을 전면에'],['faint ambience','low background ambience','balanced ambience','distinct ambience','ambience in the foreground']],
      effects:['효과음',['희미한 효과음','절제된 효과음','균형 잡힌 효과음','존재감 있는 효과음','효과음을 전면에'],['faint effects','subdued effects','balanced effects','prominent effects','effects in the foreground']]
    }
  },
  legacySound:{
    score:[null,
      ['미니멀 피아노', '여백을 둔 미니멀 피아노 선율', 'Sparse piano motif with lingering pauses'],
      ['스트링 스웰', '현악 합주가 점차 부풀어 오르는 크레셴도', 'Gradually swelling orchestral strings'],
      ['서스펜스', '긴장감을 높이는 낮은 음의 오스티나토', 'Low pulsing ostinato building suspense'],
      ['앰비언트 신스', '공간을 채우는 신스 패드와 잔잔한 아르페지오', 'Spacious synth pads and soft arpeggios']
    ],
    ambience:[null,
      ['빗소리', '빗방울이 바닥을 두드리는 소리', 'Steady rain with close droplets'],
      ['바람', '간헐적으로 세지는 바람 소리', 'Intermittent gusts of wind'],
      ['파도', '해안에서 밀려오고 부서지는 파도', 'Rolling surf washing ashore'],
      ['도시 거리', '멀리서 들리는 교통 소음과 간헐적인 경적', 'Distant traffic with an occasional horn']
    ],
    foley:[null,
      ['발걸음', '동작에 맞춘 질감 있는 발소리', 'Textured footsteps synchronized with movement'],
      ['심장 박동', '인물의 긴장을 드러내는 가까운 심장 박동', 'Close heartbeat conveying tension'],
      ['저음 임팩트', '결정적인 순간에 묵직하게 울리는 저음 타격', 'Single bass impact at the dramatic beat'],
      ['라이저', '절정으로 갈수록 음높이와 강도가 올라가는 라이저', 'Riser climbing in pitch and intensity toward the climax']
    ],
    mix:[null,
      ['대사 중심', '말할 때에는 배경음을 낮춰 대사가 또렷하게 들리게 한다.', 'Duck the background under speech for clear dialogue.'],
      ['밀착 수음', '가까이서 녹음한 질감과 미세한 호흡을 강조한다.', 'Emphasize close-miked detail and subtle breathing.'],
      ['와이드 스테레오', '주변 소리는 좌우로 넓게 펼치고 핵심 소리는 중앙에 둔다.', 'Spread ambience in wide stereo with the main sound centered.'],
      ['공간 잔향', '넓은 공간처럼 천천히 사라지는 잔향을 남긴다.', 'Let a spacious reverberant tail decay slowly.']
    ],
  },
  defaults: {optics:0,cineLight:0,shutter:0,cameraPath:0,blocking:0,transition:0,lut:0,strength:2,texture:0,finish:0,score:0,ambience:0,foley:0,mix:0,shot:1,angle:0,motion:0,composition:0,lens:0,depth:0,color:0,light:0,contrast:0,style:0,direction:0,tempo:0,ratio:0,resolution:1,fps:0,duration:5},
  groups: {
    optics:['렌즈 특성','표현 특성이나 실제 렌즈 모델 중 하나를 고르세요. 모델을 고르면 초점거리가 맞춰지고 범위 밖의 초점거리를 고르면 모델은 해제돼요. 사진은 효과를 설명하는 예시예요.',[null,
      ['구면 프라임','또렷한 윤곽과 원형 보케','현대식 구면 단렌즈의 높은 해상력과 둥근 보케','Modern spherical prime with crisp detail and circular bokeh','optic-0'],
      ['아나모픽','가로 빛줄기와 타원 보케','아나모픽 렌즈의 수평 플레어와 세로로 긴 타원형 보케','Anamorphic optics with horizontal flares and tall oval bokeh','optic-1'],
      ['빈티지 프라임','부드러운 빛 번짐','빈티지 단렌즈의 부드러운 윤곽과 따뜻한 베일 플레어','Vintage prime with gentle edge softness and warm veiling flare','optic-2'],
      ['페츠발','소용돌이치는 배경','페츠발 렌즈의 선명한 중심과 가장자리를 감싸는 회오리 보케','Petzval lens with a sharp center and swirling peripheral bokeh','optic-3']
    ]],
    cineLight:['조명 연출','얼굴의 밝은 면과 어두운 면이 어디서 갈리는지 살펴보세요. 선택하면 기본 조명 대신 이 조명을 사용해요.',[null,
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
    lens:['초점거리 · 화각','같은 위치에서 초점거리가 길수록 좁게 담겨요. 가로 36mm 풀프레임 센서의 수평 화각을 무한대 초점 기준으로 계산한 예시예요. 최종 화면 크롭, 접사, 실제 렌즈 설계에 따라 달라질 수 있어요.',[
      ['자동','장면에 맞게','','','aperture']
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
  recordTypes:[
    ['등장인물','Character','person-standing','예: 서준','외모, 나이대, 의상, 말투, 습관 등 매번 유지할 특징'],
    ['공간','Location','map-pin','예: 해안가 작업실','구조, 가구 배치, 창문 방향, 주변 풍경 등'],
    ['소품','Prop','frame','예: 낡은 필름 카메라','모양, 재질, 색, 크기, 고유한 표식 등'],
    ['기타','Reference','bookmark','예: 도시의 색감','여러 컷에서 반복해서 사용할 내용']
  ],
  fields:[
    ['subject','피사체와 행동','person-standing','누가 무엇을 하나요?','주황색 재킷을 입은 여행자가 걸음을 멈추고 먼 산을 바라본다.','Subject and action'],
    ['setting','배경과 환경','map-pin','시간, 장소, 날씨 등을 묘사해 주세요.','해가 지는 산속 호수. 산등성이에 눈이 남아 있고 바람에 잔물결이 인다.','Setting'],
    ['mood','분위기','wind','장면에서 느껴지는 감정이나 분위기','긴 여정 끝의 고요함과 벅찬 감동','Mood'],
    ['dialogue','대사','message-square-text','화자와 대사를 원하는 언어로 입력하세요.','여행자 (작게 속삭이며) “드디어 도착했어.”','Dialogue, spoken verbatim'],
    ['audio','사운드와 음악','audio-lines','배경음악, 효과음, 주변 소리','바람 소리와 잔잔한 물결, 점점 커지는 피아노 선율','Sound and music'],
    ['exclude','제외할 요소','ban','예: 자막, 로고, 흔들림','텍스트, 로고, 의상 변화','Avoid']
  ],
  presets:[
    ['시네마틱 · 네온 스릴러',{optics:2,cineLight:3,shutter:2,cameraPath:1,blocking:3,lut:6,strength:1,texture:2,warmth:1,bass:5,density:4,flow:2,dynamics:4,ratio:6}],
    ['시네마틱 · 회상 장면',{optics:3,cineLight:2,shutter:3,transition:2,lut:4,texture:3,finish:2,warmth:5,attack:1,reverb:4,width:4,flow:3,ratio:7}],
    ['여행 영화',{shot:0,motion:1,color:4,depth:2,ratio:5,duration:8}],
    ['세로형 인물 영상',{shot:2,depth:1,motion:3,ratio:1,light:1,fps:1}],
    ['제품 광고',{shot:2,motion:5,direction:2,light:3,resolution:2}],
    ['일상 다큐멘터리',{direction:1,ratio:3,color:5,duration:10}]
  ],
  guide:[
    ['카메라와 영상 설정 선택','사진과 설명을 비교해 원하는 옵션을 선택하세요. 제목 옆의 ⓘ를 누르면 용어 설명을 볼 수 있어요. 무빙 예시에서는 카메라 움직임을 비교할 수 있어요.'],
    ['미리보기 읽는 법','미리보기는 선택한 항목을 설명하는 참고 이미지예요. 샷 크기, 앵글, 구도, 렌즈, 심도, 표현 방식은 마지막으로 고른 예시를 기준으로 표시해요. 비율과 색감 효과는 함께 적용돼요. 입력한 글로 영상을 생성하지 않아요.'],
    ['시네마틱 설정','카메라, 색감 · 조명, 연출 스타일에서 시네마틱 표시가 있는 옵션을 고르세요. 한 번 더 누르면 해제돼요. 특수 무빙, 조명 연출, LUT는 대응하는 기본 설정보다 우선하며 기본 설정을 변경하면 해제돼요. 색보정은 참고 이미지에 적용되며 LUT 파일은 내보내지 않아요.'],
    ['사운드 디자인','구체적인 소리는 장면 설명에 쓰고, 사운드 탭에서는 음색과 공간, 리듬, 강약을 조절해요. 회색 슬라이더는 프롬프트에 포함되지 않아요. 값을 눌러 개별 해제할 수 있어요. 전체 무음은 입력한 대사와 사운드를 보존하고 출력할 때만 제외해요.'],
    ['간편 설정','각 메뉴의 체크박스를 켜면 해당 지시가 프롬프트에 추가돼요. 체크를 해제하면 해당 지시가 빠져요.'],
    ['참조 사진','자료에 PNG, JPG 또는 WebP 한 장을 등록할 수 있어요. 프롬프트에 사용한 자료의 사진만 함께 복사하거나 ZIP으로 저장합니다. 붙여넣는 앱에 따라 글이나 사진만 전달될 수 있어요.'],
    ['자료 보관함','등장인물, 공간, 소품 등을 등록한 뒤 원하는 컷에 체크하세요. 입력 중 @를 쓰고 이름으로 검색하세요. 방향키나 Tab으로 이동하고 Enter 또는 클릭으로 삽입해요. Esc로 닫을 수 있어요. 본문 속 @[이름]은 프롬프트에서 이름으로 바뀌고 세부 정보는 컷마다 한 번만 들어갑니다. 원본을 수정하면 연결된 컷이 함께 바뀌어요.'],
    ['장면 설명 작성','누가, 어디서, 무엇을 하는지 적고 대사와 소리를 더해 보세요. 빈 항목은 프롬프트에서 빠져요. 예시 채우기는 비어 있는 칸만 채워요.'],
    ['여러 컷 만들기','컷 추가는 영상과 사운드 설정만, 컷 복제는 설명까지 복사해요. 컷 이름 옆의 더보기에서 순서를 바꾸거나 삭제할 수 있어요. 프리셋에는 영상과 사운드 설정만 저장돼요.'],
    ['프롬프트 사용','프롬프트 만들기에서 현재 항목이나 전체 항목을 골라 복사하세요. 영어 모드에서도 직접 쓴 내용과 대사는 유지돼요. 모델에 따라 영상 규격과 소리는 생성 도구에서 따로 설정해야 해요.'],
    ['저장 위치','자료 보관함은 이 브라우저에서 새 프로젝트에도 유지돼요. 프로젝트 파일에는 보관함 전체가 포함돼요. 기기를 옮기거나 브라우저 데이터를 지우기 전에 전체 내보내기에서 프로젝트 파일을 내려받으세요. 프로젝트 이름을 누르면 파일을 열 수 있어요.']
  ]
}
// Unspecified sound values and unchecked instructions do not affect a prompt.
for (const key of ['flow', ...Object.keys(window.GAME_DB.sound.sliders),
  ...Object.values(window.GAME_DB.checks).flatMap(group => Object.keys(group))]) {
  window.GAME_DB.defaults[key] = 0
}

// Still images reuse the visual settings, with their own text, presets and export format.
{
  const video=window.GAME_DB
  video.mode='video'
  video.unit='컷'
  video.settingsLabel='영상·사운드'
  video.startRef='shot'
  video.photoLimit=12*1024*1024
  const groups=video.groups
  const image={
    mode:'image',unit:'이미지',startRef:'style',settingsLabel:'이미지',
    recordTypes:video.recordTypes,cinema:video.cinema,
    tabs:[
      ['image','화풍 · 용도',['style','purpose','detail','backdrop']],
      ['focus','구도 · 초점',['shot','angle','composition','lens','optics','depth']],
      ['palette','색감 · 조명',['color','contrast','lut','light','cineLight','texture','finish']],
      ['crop','이미지 규격',['ratio','size','margin']]
    ],
    checks:{
      image:{noLogo:video.checks['settings-2'].noLogo, cleanEdge:['테두리 제외','프레임이나 장식 테두리를 넣지 않는다.','No decorative frame or border.']},
      focus:{horizon:video.checks.camera.horizon,whole:['피사체 잘림 방지','주요 피사체의 전체 윤곽을 프레임 안에 담는다.','Keep the complete subject within the frame.']},
      palette:{neutral:['중립적인 흰색','흰색 영역에 불필요한 색 번짐을 억제한다.','Keep whites neutral.']},
      crop:{edge:['가장자리까지 채우기','여백 테두리 없이 가장자리까지 채운다.','Use full bleed to every edge.']}
    },
    defaults:{style:0,purpose:0,detail:0,backdrop:0,ratio:0,size:1,margin:0,shot:0,angle:0,composition:0,lens:0,optics:0,depth:0,color:0,contrast:0,lut:0,strength:2,light:0,cineLight:0,texture:0,finish:0},
    groups:{
      ...groups,
      style:['이미지 화풍','피사체와 빛을 어떤 방식으로 묘사할지 골라요. 극사실은 표면의 미세한 결까지 사실적으로 표현해요.',[
        ['극사실','실제 같은 재질과 빛','극사실 사진, 실제 광학 특성과 미세한 표면 질감, 물리적으로 자연스러운 반사와 그림자, 절제된 보정','Hyperrealistic photography, true-to-life optics, fine surface texture, physically plausible reflections and shadows, no artificial smoothing','optic-0'],
        ['자연스러운 사진','일상의 자연광과 색','자연스러운 사진의 색과 질감','Natural photographic color and texture','shot-1'],
        ['유화','두터운 붓 자국','팔레트 나이프와 두꺼운 붓질의 임파스토 유화','Impasto oil painting with thick palette knife strokes','art-0'],
        ['수채화','물감이 번지는 종이','종이 위에 투명하게 번지는 수채화','Transparent watercolor washes on paper','style-3'],
        ['펜 드로잉','가는 선과 교차 음영','가는 잉크 선과 교차 해칭으로 명암을 그린 펜화','Fine ink contours with crosshatched shading','art-1'],
        ['플랫 벡터','간결한 도형과 면','기하학적 도형과 단순한 색면의 벡터 일러스트','Flat vector illustration with clean geometric shapes','art-2'],
        ['픽셀 아트','선명한 사각 픽셀','제한된 팔레트로 명암을 표현한 선명한 픽셀 아트','Crisp pixel art with a limited palette','art-3'],
        ['3D 렌더','입체적인 형태와 재질','입체적인 형태의 스타일라이즈드 3D 렌더','Stylized three-dimensional render','style-1']
      ]],
      purpose:['이미지 용도','최종 사용처에 따라 시선의 중심과 정보량을 정해요.',[
        ['시네마틱 스틸','영화의 한 장면','시네마틱 스틸, 영화처럼 깊이 있는 공간과 서사를 암시하는 한 장면','Cinematic film still with layered depth and implied narrative','film'],
        ['에디토리얼','잡지와 화보','주제가 한눈에 들어오는 잡지 화보','Editorial image with a clear focal point','book-open'],
        ['제품 비주얼','형태와 소재 강조','제품의 실루엣과 소재가 선명하게 보이는 광고 이미지','Product advertising image emphasizing silhouette and materials','scan'],
        ['포스터','강한 시각적 위계','시선의 흐름과 위계가 명확한 포스터 구성','Poster with a strong visual hierarchy','panels-top-left'],
        ['콘셉트 아트','세계관과 공간 설계','세계관과 공간의 설계가 드러나는 콘셉트 아트','Concept art with coherent worldbuilding and spatial design','mountain'],
        ['일반 이미지','용도 지정 안 함','','','image']
      ]],
      detail:['세부 묘사','어디까지 디테일을 표현할지 정해요.',[
        ['자동','화풍에 맞게','','','aperture'],
        ['간결하게','큰 형태 중심','작은 요소를 덜어내고 큰 형태를 강조한다.','Simplify minor elements and emphasize main shapes.','square'],
        ['선택적 묘사','주제 중심','중심 피사체에 디테일을 집중한다.','Concentrate detail on the main subject.','focus'],
        ['정밀 묘사','표면의 결까지','재질마다 다른 미세한 표면 결을 정교하게 표현한다.','Resolve fine surface detail specific to each material.','scan-eye']
      ]],
      backdrop:['배경 처리','장면 설명의 배경을 어떻게 표현할지 선택하세요.',[
        ['장면 그대로','설명에 맞게','','','image'],
        ['단색','깔끔한 배경','균일한 단색 배경','Solid color background','square'],
        ['그라데이션','부드러운 색의 변화','부드럽게 이어지는 그라데이션 배경','Smooth gradient background','blend'],
        ['스튜디오','경계선 없는 배경','벽과 바닥의 경계가 보이지 않는 스튜디오 배경','Seamless studio cyclorama','sun']
      ]],
      shot:['화면 범위','피사체를 얼마나 크게 담을지 정해요.',[
        ['자동','주제에 맞게','','','scan'],groups.shot[2][0],groups.shot[2][1],
        ['클로즈업','피사체를 크게','피사체를 크게 담은 클로즈업','a close-up of the main subject','shot-2'],groups.shot[2][3]
      ]],
      depth:[groups.depth[0],groups.depth[1],groups.depth[2].slice(0,3)],
      ratio:['화면 비율','이미지의 가로와 세로 비율이에요. 영상의 첫 프레임으로 쓰려면 영상과 같은 비율을 선택하세요.',[
        ['16:9','가로 화면'],['9:16','세로 화면'],['1:1','정사각형'],['4:3','일반 사진'],['4:5','세로 피드'],['21:9','울트라와이드'],['2.39:1','시네마스코프'],['1.85:1','극장 와이드'],['3:2','가로 사진'],['2:3','세로 사진'],['3:4','인물 사진'],['5:4','인쇄용 가로']
      ]],
      size:['출력 크기','긴 변을 기준으로 비율에 맞춘 목표 픽셀 크기예요. 실제 크기는 이미지 생성 도구에서 설정하세요.',[
        ['1K','시안',1024],['2K','일반',2048],['4K','고해상도',4096],['8K','대형 인쇄',8192]
      ]],
      margin:['문구 여백','텍스트를 배치할 위치에 시각적으로 복잡한 요소가 겹치지 않게 해요.',[
        ['자동','지정 안 함','','','frame'],
        ['왼쪽 여백','좌측을 비우기','왼쪽에 문구용 여백을 남긴다.','Reserve clear copy space on the left.','panel-left'],
        ['오른쪽 여백','우측을 비우기','오른쪽에 문구용 여백을 남긴다.','Reserve clear copy space on the right.','panel-right'],
        ['상단 여백','제목 공간','상단에 제목용 여백을 남긴다.','Leave space for a headline at the top.','panels-top-left']
      ]]
    },
    fields:[
      ['subject','주제와 피사체','person-standing','무엇을 그릴까요? 외모, 표정, 자세 등','붉은 목도리를 두른 단발머리 여성의 옆모습','Subject'],
      ['setting','배경과 공간','map-pin','장소, 시간대, 주변 요소','비가 내리는 푸른 저녁의 도심 거리','Setting'],
      ['mood','분위기','wind','감정과 전체적인 인상','고요하고 사색적인 분위기','Mood'],
      ['details','소재와 디테일','scan','색상, 패턴, 재질, 작은 소품','짙은 코트에 맺힌 빗방울과 멀리 흐릿한 차량 불빛','Materials and details'],
      ['lettering','이미지 속 문구','file-text','그대로 표시할 글자만 입력하세요.','','Exact visible text'],
      ['exclude','제외할 요소','ban','피하고 싶은 요소','과도하게 매끈한 피부, 워터마크','Avoid']
    ],
    presets:[
      ['시네마틱 · 극사실 야경',{optics:2,cineLight:3,shot:3,lut:6,strength:1,texture:2,finish:1,ratio:6,depth:1}],
      ['자연광 인물 화보',{style:1,purpose:1,shot:2,lens:3,depth:1,light:1,ratio:4}],
      ['스튜디오 제품 사진',{purpose:2,detail:3,backdrop:3,ratio:2,light:1,whole:1}],
      ['수채화 포스터',{purpose:3,style:3,ratio:9,margin:3,color:6}],
      ['유화 풍경',{style:2,purpose:4,shot:1,ratio:8,detail:2}]
    ],
    guide:[
      ['이미지와 영상','상단에서 모드를 바꾸세요. 이미지와 영상의 작업 내용과 프리셋은 따로 저장되고 자료 보관함은 공유합니다.'],
      ['이미지 미리보기','마지막으로 선택한 화풍, 구도, 렌즈 또는 조명의 참고 이미지에 비율과 색보정을 적용합니다. 설명을 바탕으로 실제 이미지를 생성하지 않아요.'],
      ['영상으로 이어가기','현재 이미지의 구도, 색감, 설명과 연결한 자료를 새 영상 컷으로 가져옵니다. 실제 생성한 이미지는 영상 도구에 첫 프레임으로 첨부하세요.'],
      ...video.guide.filter(([title])=>['자료 보관함','프롬프트 사용','저장 위치','참조 사진'].includes(title))
    ]
  }
  for(const group of Object.values(image.checks))for(const key of Object.keys(group))image.defaults[key]=0
  groups.ratio[2].push(...image.groups.ratio[2].slice(groups.ratio[2].length))
  // Millimetres are stored by index. Keep the three original choices first.
  video.focal={
    width:36,sceneWidth:3600,base:12,example:50,
    lengths:[24,50,85,12,14,15,16,18,20,21,25,28,32,35,40,47,55,58,65,70,75,80,90,100,105,120,135,150,180,200,250,300,400,500,600,800],
    bands:[
      [21,'초광각','건축 · 실내 · 광활한 풍경','ultra-wide'],
      [35,'광각','거리 · 공간을 살린 인물','wide-angle'],
      [58,'표준','일상 · 대화 · 자연스러운 시선','normal'],
      [105,'준망원','인물 · 뷰티 · 제품','short telephoto'],
      [250,'망원','무대 · 스포츠 · 멀리 있는 피사체','telephoto'],
      [800,'초망원','야생동물 · 항공 · 원거리 경기','super-telephoto']
    ],
    // Model, application, description (KO/EN), focal range, starting focal length and example.
    models:[
      ['매크로','곤충 · 작은 제품의 질감','접사로 미세한 표면과 디테일을 강조','Resolve minute surface detail in close-up',100,100,100,'optic-0-special','Canon EF 100mm f/2.8L Macro IS USM'],
      ['대각선 어안','강하게 휘어지는 주변부','화면을 가득 채우는 대각선 어안 특유의 곡선 왜곡','Full-frame fisheye projection with dramatically curved edges',15,15,15,'optic-1-special','Canon EF 8–15mm f/4L Fisheye USM','fisheye'],
      ['틸트 시프트','좁은 초점 띠 · 미니어처','초점면을 기울여 좁은 띠만 선명한 미니어처 효과','Tilt the focus plane for a narrow band of sharpness and a miniature effect',45,45,45,'optic-2-special','Canon TS-E 45mm f/2.8'],
      ['프로브 매크로','주변까지 담는 광각 접사','낮은 시점의 광각 접사로 작은 피사체와 주변 환경을 함께 담는다','Wide-angle macro perspective close to the ground, retaining the surroundings',24,24,24,'optic-3-special','Laowa 24mm f/14 2X Macro Probe'],
      ['광각 줌','실내 · 건축','공간이 넓게 보이는 광각 줌','Wide zoom emphasizing spatial context',16,35,20,'shot-0','Sony FE 16–35mm F2.8 GM II'],
      ['표준 줌','일상 · 인물','광각에서 준망원까지의 표준 줌','Standard zoom for environmental and portrait framing',24,70,50,'shot-1','Sony FE 24–70mm F2.8 GM II'],
      ['망원 줌','공연 · 스포츠','먼 피사체를 분리하는 망원 줌','Telephoto zoom isolating a distant subject',70,200,135,'shot-2','Sony FE 70–200mm F2.8 GM OSS II'],
      ['초망원 줌','야생동물 · 항공','멀리 있는 피사체를 좁게 담는 초망원 줌','Super-telephoto zoom for distant detail',100,400,300,'shot-2','Sony FE 100–400mm F4.5–5.6 GM OSS'],
      ['시네 프라임','인물과 주변의 균형','부드러운 초점 이탈과 자연스러운 인물 묘사','Gentle focus falloff and natural portrait rendering',47,47,47,'optic-0','ARRI Signature Prime 47mm T1.8'],
      ['시네 프라임','대화 · 공간감','피사체와 주변 공간을 또렷하게 구분','Clear separation of the subject and its environment',35,35,35,'optic-0','ZEISS Supreme Prime 35mm T1.5'],
      ['시네 프라임','피부색 · 인물','따뜻한 피부색과 매끄러운 초점 전환부','Warm skin tones and a smooth transition from sharp to defocused areas',50,50,50,'optic-2','Cooke S8/i FF 50mm T1.4'],
      ['아나모픽 1.6×','넓은 수평 화각','1.6배 아나모픽의 수평 플레어와 타원형 보케','1.6× anamorphic horizontal streaks and oval bokeh',50,50,50,'optic-1','SIRUI Venus 50mm T2.9 1.6×',1.6]
    ]
  }
  const focal=video.focal
  image.focal=focal
  const lens=groups.lens[2]
  for(const mm of focal.lengths){
    const [,ko,,en]=focal.bands.find(([max])=>mm<=max)
    lens.push([mm+'mm '+ko,ko,mm+'mm '+ko+' 렌즈',mm+'mm '+en+' lens','shot-0',mm])
  }
  for(const [label,desc,ko,en,min,max,start,art,model,projection] of focal.models){
    groups.optics[2].push([label,desc,model+' · '+ko,model+' · '+en,art,{min,max,start,model,projection}])
  }
  video.image=image
}
