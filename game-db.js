window.GAME_DB = {
  "version": 1,
  "brand": "PORTSIDE",
  "subtitle": "기업 경영 시뮬레이터",
  "development": {
  "defaultTech": "standard",
  "techSlots": 4,
  "prototype": {"baseDays":2,"workPerDay":2,"techDays":1,"maxDays":24},
  "marginGuide": {"marketShare":0.94,"qualityPower":0.45,"minPriceFactor":0.78,"maxPriceFactor":1.28},
  "nameLimit": 34,
  "designFee": 150000,
  "defaultMargin": 28,
  "marginMin": 0,
  "marginMax": 85,
  "percent": 100,
  "roundWork": 4,
  "tiers": {
    "entry": {
      "name": "엔트리급",
      "cost": 0.85,
      "work": 0.9,
      "quality": 0.9
    },
    "mid": {
      "name": "중급",
      "cost": 1,
      "work": 1,
      "quality": 1
    },
    "flagship": {
      "name": "플래그십",
      "cost": 1.65,
      "work": 1.5,
      "quality": 1.38,
      "extraMaterial": 1
    }
  },
  "finishes": {
    "standard": {
      "name": "기본 마감",
      "cost": 1,
      "work": 1,
      "quality": 1
    },
    "fine": {
      "name": "정밀 마감",
      "cost": 1.25,
      "work": 1.25,
      "quality": 1.13
    },
    "artisan": {
      "name": "최상급 마감",
      "cost": 1.6,
      "work": 1.5,
      "quality": 1.28
    }
  },
  "subtypes": [
    {
      "cost": 1,
      "work": 1,
      "quality": 1
    },
    {
      "cost": 1.18,
      "work": 1.25,
      "quality": 1.12
    },
    {"cost":1.08,"work":1.12,"quality":1.05},
    {"cost":1.32,"work":1.4,"quality":1.2},
    {"cost":1.48,"work":1.6,"quality":1.27}
  ],
  "techNames": [
    "표준 공법",
    "정밀 설계",
    "공정 자동화",
    "통합 설계"
  ],
  "nodes": {
    "lab": {
      "icon": "development",
      "name": "연구개발 부서",
      "department": true,
      "desc": "제품 기술 연구를 시작할 수 있습니다.",
      "cost": 1500000,
      "days": 2,
      "needs": []
    },
    "precision": {
      "icon": "design",
      "tech": 1,
      "name": "정밀 설계",
      "desc": "품질을 높이는 제품 기술을 해금합니다.",
      "cost": 1100000,
      "days": 3,
      "needs": [
        "lab"
      ],
      "quality": 1.22,
      "costFactor": 1.1
    },
    "process": {
      "icon": "production",
      "tech": 2,
      "name": "공정 기술",
      "desc": "작업 시간을 단축하는 제품 기술을 해금합니다.",
      "cost": 850000,
      "days": 2,
      "needs": [
        "lab"
      ],
      "work": 0.72
    },
    "integration": {
      "icon": "layers",
      "tech": 3,
      "name": "통합 설계",
      "desc": "고급 제품의 품질과 작업 효율을 함께 높입니다.",
      "cost": 2600000,
      "days": 5,
      "needs": [
        "precision",
        "process"
      ],
      "quality": 1.23,
      "work": 0.85
    },
    "operations": {
      "icon": "firms",
      "name": "운영 기획팀",
      "desc": "일일 작업 능력이 증가합니다.",
      "cost": 1200000,
      "days": 2,
      "needs": [],
      "work": 4
    },
    "network": {
      "icon": "market",
      "name": "유통 제휴팀",
      "desc": "계약 유통사의 일일 판매 한도가 늘어납니다.",
      "cost": 950000,
      "days": 3,
      "needs": [
        "operations"
      ],
      "capacity": 16
    },
    "warehousing": {
      "icon": "box",
      "name": "자원 관리팀",
      "desc": "입고 처리량과 보관 용량이 늘어납니다.",
      "cost": 1650000,
      "days": 3,
      "needs": [
        "operations"
      ],
      "dock": 8,
      "storage": 80
    },
    "testing": {"icon":"development","name":"신뢰성 시험","desc":"반복 시험으로 제품 품질을 12% 높입니다.","cost":900000,"days":2,"needs":["lab"],"quality":1.12,"tech":true},
    "sourcing": {"icon":"box","name":"대체 자재 검증","desc":"같은 자재가 두 단위 이상 필요한 설계에서 사용량이 가장 많은 자재를 한 단위 줄입니다.","cost":1200000,"days":3,"needs":["lab"],"materialSaving":1,"tech":true},
    "simulation": {"icon":"screen","name":"가상 시제품","desc":"시제품 검증을 가상화해 작업 공수를 14%, 가공비를 6% 줄입니다.","cost":1500000,"days":3,"needs":["precision"],"work":0.86,"costFactor":0.94,"tech":true},
    "metrology": {"icon":"bars","name":"계측 자동화","desc":"계측 자동화로 제품 품질을 15% 높이고 작업 공수를 8% 줄입니다.","cost":1550000,"days":4,"needs":["precision","testing"],"quality":1.15,"work":0.92,"tech":true},
    "sustainable": {"icon":"layers","name":"저자원 공법","desc":"자재 수율을 높여 설계의 자재 소모를 최대 한 단위 줄이고, 가공비를 11% 낮춥니다.","cost":1850000,"days":4,"needs":["sourcing","process"],"materialSaving":1,"costFactor":0.89,"tech":true},
    "rapid": {"icon":"forward","name":"신속 작업 공법","desc":"반복 작업을 간소화해 공수를 20% 줄입니다.","cost":1650000,"days":4,"needs":["process"],"work":0.8,"tech":true},
    "craft": {"icon":"design","name":"고급 마감 기술","desc":"작업 공수와 가공비를 각각 10% 늘리는 대신 품질을 24% 높입니다.","cost":1950000,"days":4,"needs":["testing"],"quality":1.24,"work":1.1,"costFactor":1.1,"tech":true},
    "modular": {"icon":"layers","name":"모듈 재사용","desc":"검증된 모듈을 재사용해 작업 공수를 12%, 가공비를 14% 줄입니다.","cost":2300000,"days":4,"needs":["simulation","rapid"],"work":0.88,"costFactor":0.86,"tech":true},
    "stability": {"icon":"development","name":"장기 안정성 설계","desc":"성능 편차를 줄여 제품 품질을 28% 높입니다.","cost":2650000,"days":5,"needs":["metrology","craft"],"quality":1.28,"tech":true},
    "yield": {"icon":"production","name":"고수율 작업 표준","desc":"자재를 최대 한 단위 덜 사용하고 작업 공수를 12% 줄입니다.","cost":2750000,"days":5,"needs":["sustainable","rapid"],"materialSaving":1,"work":0.88,"tech":true},
    "platform": {"icon":"layers","name":"공통 제품 플랫폼","desc":"공통 설계를 적용해 품질을 12% 높이고 작업 공수와 가공비를 각각 15% 줄입니다.","cost":3600000,"days":6,"needs":["integration","modular"],"quality":1.12,"work":0.85,"costFactor":0.85,"tech":true},
    "premium": {"icon":"goal","name":"고성능 제품 설계","desc":"검증과 보강을 거쳐 품질을 34% 높입니다. 가공비는 15% 늘어납니다.","cost":3850000,"days":6,"needs":["stability","integration"],"quality":1.34,"costFactor":1.15,"tech":true},
    "lowCost": {"icon":"production","name":"저비용 양산 기술","desc":"공정을 정리해 가공비를 22%, 작업 공수를 10% 줄입니다.","cost":3400000,"days":6,"needs":["yield","modular"],"costFactor":0.78,"work":0.9,"tech":true},
    "adaptive": {"icon":"settings","name":"적응형 작업 제어","desc":"고급 제어로 품질을 18% 높이고 작업 공수를 22% 줄입니다.","cost":5200000,"days":7,"needs":["platform","lowCost"],"quality":1.18,"work":0.78,"tech":true},
    "training": {"icon":"firms","name":"직무 교육팀","desc":"교육을 통해 일일 작업 능력을 3공수 높입니다.","cost":850000,"days":2,"needs":["operations"],"work":3},
    "accounting": {"icon":"finance","name":"자금 관리팀","desc":"차입 구조를 최적화해 실효 연이율을 8% 낮춥니다.","cost":950000,"days":3,"needs":["operations"],"interestDiscount":0.08},
    "procurement": {"icon":"box","name":"구매 협상팀","desc":"운송사와 계약해 국내외 발주 운임을 12% 낮춥니다.","cost":1250000,"days":3,"needs":["warehousing"],"freightDiscount":0.12},
    "dispatch": {"icon":"logistics","name":"입출고 관제팀","desc":"일일 하역 처리량을 8개, 보관 용량을 35칸 늘립니다.","cost":1350000,"days":3,"needs":["warehousing"],"dock":8,"storage":35},
    "marketing": {"icon":"market","name":"브랜드 운영팀","desc":"고객 도달 배율을 0.18 높입니다.","cost":1500000,"days":3,"needs":["network"],"reach":0.18},
    "contracts": {"icon":"finance","name":"채널 계약팀","desc":"유통 판매 수수료를 2%p 낮춥니다.","cost":1650000,"days":4,"needs":["network","accounting"],"feeDiscount":0.02},
    "maintenance": {"icon":"production","name":"설비 관리팀","desc":"유지비 지출을 관리해 일일 고정비를 8% 줄입니다.","cost":1450000,"days":3,"needs":["training","accounting"],"overheadDiscount":0.08},
    "shift": {"icon":"clock","name":"교대 운영팀","desc":"성수기에 대응할 추가 교대를 편성해 일일 작업 능력을 6공수 높입니다.","cost":2100000,"days":4,"needs":["training"],"work":6},
    "freightDesk": {"icon":"logistics","name":"운송 계약팀","desc":"장기 계약으로 운임을 추가로 13% 낮추고, 기본 운송 기간이 하루를 넘는 노선은 납기를 하루 줄입니다.","cost":2450000,"days":4,"needs":["procurement","dispatch"],"freightDiscount":0.13,"transitDays":1},
    "inventory": {"icon":"layers","name":"통합 재고팀","desc":"보관 용량을 125칸, 일일 하역 처리량을 10개 늘립니다.","cost":2700000,"days":4,"needs":["dispatch","maintenance"],"storage":125,"dock":10},
    "growth": {"icon":"bars","name":"판매 분석팀","desc":"고객 도달 배율을 0.22, 일일 판매 한도를 14개 높입니다.","cost":2650000,"days":5,"needs":["marketing","contracts"],"reach":0.22,"capacity":14},
    "treasury": {"icon":"cash","name":"재무 전략실","desc":"실효 연이율을 추가로 10% 낮추고 일일 고정비도 5% 줄입니다.","cost":2850000,"days":5,"needs":["accounting","maintenance"],"interestDiscount":0.1,"overheadDiscount":0.05},
    "coordination": {"icon":"settings","name":"통합 운영실","desc":"일일 작업 능력을 8공수, 하역 처리량을 9개 높입니다.","cost":4350000,"days":6,"needs":["shift","inventory","freightDesk"],"work":8,"dock":9},
    "partnership": {"icon":"goal","name":"전략 제휴실","desc":"유통 수수료를 추가로 2%p 낮추고 일일 판매 한도를 20개 높입니다.","cost":4500000,"days":6,"needs":["growth","treasury"],"feeDiscount":0.02,"capacity":20}
  },
  "legacyChannels": [
    {
      "name": "해원 도매망",
      "fee": 0,
      "reach": 1,
      "capacity": 1000
    }
  ],
  "legacySubtype": [
    "표준형",
    "확장형"
  ]
} ,
  "tutorial": [
  {
    "target": "map",
    "title": "산업 지도",
    "body": "마우스로 끌거나 WASD로 이동하세요. 시설 위에 커서를 올리면 이름이 표시되고, 클릭하면 비용과 용도를 확인할 수 있습니다."
  },
  {
    "target": "site",
    "title": "첫 사업장",
    "body": "시설 정보에서 첫 사업장을 임대하세요. 이후 다른 시설도 같은 방식으로 확보할 수 있습니다."
  },
  {
    "target": "design",
    "title": "첫 제품 설계",
    "body": "제품 운영에서 이름과 사양을 정하고 개발을 시작하세요. 비용과 완료일을 확인한 뒤 같은 창에서 조달 단계로 이어집니다."
  },
  {
    "target": "market",
    "title": "필요량 조달",
    "body": "제품 운영의 조달 단계에서 보유량, 입고 예정량, 주문할 수량을 확인하세요. 도착일과 총액을 검토한 뒤 부족분을 한 번에 주문할 수 있습니다."
  },
  {
    "target": "clock",
    "title": "운영 시계",
    "body": "하루 진행 버튼을 누르면 시간이 하루 흐릅니다. 스페이스바로 일시정지와 진행을 전환하고 배속을 바꿀 수 있습니다."
  },
  {
    "target": "logistics",
    "title": "물류 센터",
    "body": "입고 예정일과 하역 대기를 확인하세요. 창고가 가득 차면 발주품을 받지 못합니다. 자주 쓰는 자재는 자동 발주를 설정할 수 있습니다."
  },
  {
    "target": "production",
    "title": "생산과 출시",
    "body": "개발과 조달이 끝난 뒤 원하는 수량을 제작 대기열에 추가하세요. 월간 계획이 켜져 있으면 영업일마다 준비된 물량도 자동 투입합니다."
  },
  {
    "target": "sales",
    "title": "첫 판매",
    "body": "제품 운영의 판매 단계에서 단가와 정산액을 비교하세요. 재고가 있으면 국내 판매를 시작하거나 납품·해외 판매를 확정할 수 있습니다."
  },
  {
    "target": "development",
    "title": "연구·조직",
    "body": "아이콘에 마우스를 올리거나 키보드로 선택해 효과를 확인하세요. 선으로 연결된 선행 프로젝트를 완료하면 다음 단계가 열립니다."
  },
  {
    "target": "finance",
    "title": "재무 장부",
    "body": "현금, 누적 손익, 대출 잔액을 확인하세요. 매출과 실제 입금 내역은 거래 장부에 기록됩니다."
  },
  {
    "target": "firms",
    "title": "기업 정보",
    "body": "공급사와 경쟁사의 주력 품목, 가동 상태, 최근 판단을 확인할 수 있습니다."
  },
  {
    "target": "news",
    "title": "산업 통신",
    "body": "경기 충격과 경쟁사 소식을 확인하세요. 공급 차질이나 수요 급등에 맞춰 발주·판매 계획을 조정할 수 있습니다."
  },
  {
    "target": "overview",
    "title": "운영 현황",
    "body": "원자재 시세와 경영 목표를 확인하세요. 목표를 눌러 관련 화면으로 이동할 수 있습니다."
  },
  {
    "target": "system",
    "title": "게임 설정",
    "body": "게임 저장, 실행본 내려받기, 새 회사 설립을 할 수 있습니다. 물음표 버튼으로 튜토리얼을 다시 열 수 있습니다."
  }
],
  "regions": {
  "busan": {
    "name": "부산",
    "port": "부산신항",
    "district": "강서 물류지구",
    "zone": [
      "명지 업무지구",
      "미음 산업단지",
      "부산신항 배후단지",
      "녹산 개발부지",
      "부산신항 자유무역지역",
      "지사 연구단지"
    ],
    "rent": 1,
    "freight": 0.9,
    "seed": 1948,
    "code": "BUSAN"
  },
  "incheon": {
    "name": "인천",
    "port": "인천항",
    "district": "송도·남동 산업지구",
    "zone": [
      "송도 업무지구",
      "남동국가산업단지",
      "인천신항 배후단지",
      "아암 개발부지",
      "인천 내항 물류지구",
      "청라 연구지구"
    ],
    "rent": 1.12,
    "freight": 1,
    "seed": 2470,
    "code": "INCHEON"
  },
  "ulsan": {
    "name": "울산",
    "port": "울산항",
    "district": "온산 산업지구",
    "zone": [
      "삼산 업무지구",
      "온산국가산업단지",
      "울산신항 배후단지",
      "울주 개발부지",
      "울산신항 물류지구",
      "테크노산업단지"
    ],
    "rent": 0.93,
    "freight": 1.08,
    "seed": 3136,
    "code": "ULSAN"
  }
},
  "startup": {
  "defaultSector": "devices",
  "defaultRegion": "busan",
  "legacySector":"electronics",
  "selectable": ["automotive","devices","dining","apparel","audio","studio"],
  "defaultFunding": "standard",
  "defaultClimate": "normal",
  "nameLength": 28,
  "funding": {
    "lean": {
      "name": "소자본 창업",
      "cash": 24000000
    },
    "standard": {
      "name": "일반 창업"
    },
    "funded": {
      "name": "투자 유치",
      "cash": 160000000
    }
  },
  "climates": {
    "normal": {
      "name": "평시",
      "event": null
    },
    "boom": {
      "name": "호황",
      "event": "boom"
    },
    "slump": {
      "name": "경기 침체",
      "event": "slump"
    }
  }
},
  "sectors": {
  "automotive": {
    "name": "자동차 제조업",
    "label": "자동차 제조업",
    "icon": "car",
    "color": "sage",
    "description": "설계 사무소에서 차종을 기획하고 완성차 공장을 확보해 차량을 출고합니다.",
    "raw": ["bodykit","powertrain","cabin"],
    "products": ["sedan","suv","van","hatch","coupe","pickup","bus","truck","wagon"],
    "goods": {"bodykit":{"name":"차체·섀시 키트","short":"차체·섀시 키트","base":4800000,"supply":45},"powertrain":{"name":"구동계 모듈","short":"구동계 모듈","base":3800000,"supply":38},"cabin":{"name":"전장·내장 세트","short":"전장·내장 세트","base":1800000,"supply":43},"sedan":{"name":"승용 세단","short":"승용 세단","base":23800000,"demand":12,"elasticity":1.25,"bom":{"bodykit":1,"powertrain":1,"cabin":1},"work":5,"conversion":4100000,"research":128520000},"suv":{"name":"SUV","short":"SUV","base":39600000,"demand":9,"elasticity":1.25,"bom":{"bodykit":2,"powertrain":1,"cabin":1},"work":7,"conversion":5500000,"research":160380000},"van":{"name":"상용차","short":"상용차","base":48400000,"demand":6,"elasticity":1.25,"bom":{"bodykit":2,"powertrain":1,"cabin":2},"work":9,"conversion":6700000,"research":130680000},"hatch":{"name":"해치백","short":"해치백","base":18600000,"demand":12,"elasticity":1.25,"bom":{"bodykit":1,"powertrain":1,"cabin":1},"work":4,"conversion":3200000,"research":100440000},"coupe":{"name":"스포츠카","short":"스포츠카","base":53400000,"demand":6,"elasticity":1.25,"bom":{"bodykit":2,"powertrain":2,"cabin":2},"work":10,"conversion":8200000,"research":144180000},"pickup":{"name":"픽업트럭","short":"픽업트럭","base":42100000,"demand":7,"elasticity":1.25,"bom":{"bodykit":2,"powertrain":2,"cabin":1},"work":8,"conversion":6400000,"research":132615000},"bus":{"name":"버스","short":"버스","base":128000000,"demand":3,"elasticity":1.25,"bom":{"bodykit":5,"powertrain":3,"cabin":4},"work":15,"conversion":18200000,"research":172800000},"truck":{"name":"화물차","short":"화물차","base":71500000,"demand":5,"elasticity":1.25,"bom":{"bodykit":3,"powertrain":3,"cabin":2},"work":12,"conversion":11700000,"research":160875000},"wagon":{"name":"왜건","short":"왜건","base":33800000,"demand":8,"elasticity":1.25,"bom":{"bodykit":2,"powertrain":1,"cabin":1},"work":6,"conversion":5100000,"research":121680000}},
    "categories": {"sedan":["도심형 세단","장거리 세단","준중형 세단","대형 세단","고성능 세단"],"suv":["소형 SUV","패밀리 SUV","오프로드 SUV","전기 SUV","대형 3열 SUV"],"van":["화물 밴","승합 밴","냉동 밴","캠핑 밴","전기 배송 밴"],"hatch":["경형 해치백","도심 해치백","핫해치","전기 해치백","크로스 해치백"],"coupe":["스포츠 쿠페","로드스터","그랜드 투어러","트랙 에디션","전기 스포츠카"],"pickup":["싱글캡","더블캡","오프로드 픽업","전기 픽업","중량 픽업"],"bus":["셔틀 버스","시내 버스","광역 버스","전기 저상버스","미니버스"],"truck":["소형 카고","중형 카고","냉장 탑차","견인 트랙터","친환경 화물차"],"wagon":["투어링 왜건","크로스 왜건","플러그인 왜건","고성능 왜건","가족형 왜건"]},
    "firms": [["동해 차체","차체 프레스"],["세림 모션","전동 구동계"],["다온 인테리어","차량 전장·내장"],["아성 모터스","양산 승용차"],["리온 자동차","레저·가족 차량"],["태산 상용","법인 운송 차량"]],
    "siteNames": {"office":"항만 차량 설계소","works":"동부 완성차 조립장","store":"차량 부품 창고","wharf":"자동차 선적장","annex":"북부 시험 공장"},
    "channels": [{"name":"해원 오토딜러","fee":0.075,"reach":1.2,"capacity":9},{"name":"로드플릿 법인판매","fee":0.12,"reach":1.55,"capacity":18}],
    "technologies": ["표준 차량 플랫폼","모듈러 차체","정밀 용접 제어","통합 주행 제어"],
    "shock": {"name":"차량 교체 수요","detail":"법인 차량 교체로 차체 조달과 승용차 주문이 늘어납니다."},
    "chain": "차체·섀시 키트 → 승용 세단",
    "mode": "assembly",
    "capitalScale": 24,
    "freight": 35,
    "batch": [1,2,4,8],
    "lots": [1,3,6,12],
    "labels": {"officeDesc":"설계 사무소에서 차종을 기획하고 완성차 공장을 확보해 차량을 출고합니다.","missionHints":{"1":"거래소에서 차체·구동계·전장을 확보하세요.","2":"완성차 조립장이나 조립동을 확보한 뒤 첫 차종을 생산하세요."},"capacityNeed":"완성차 공장 또는 조립동을 먼저 확보하세요.","prototype":"시험차 검증","rawTab":"차량 부품 조달","missionIssue":"조립 부품 필요"},
    "workflow": {"tierLabel":"차량 트림","tierNames":{"entry":"기본 트림","mid":"고급 트림","flagship":"퍼포먼스 트림"},"finishLabel":"품질 검증","finishNames":{"standard":"표준 검사","fine":"정밀 검사","artisan":"내구 검증"},"stages":["차체 조립","전장·구동계 장착","출고 검사"]}
  },
  "devices": {
    "name": "전자제품",
    "label": "전자제품",
    "icon": "device",
    "color": "sage",
    "description": "모바일·컴퓨팅 기기를 설계하고 통신사와 전자 전문점을 통해 판매합니다.",
    "raw": ["soc","display","powercell"],
    "products": ["phone","tablet","laptop","watch","monitor","tv","camera","console","smarthome"],
    "goods": {"soc":{"name":"모바일 SoC","short":"모바일 SoC","base":98000,"supply":64},"display":{"name":"디스플레이 모듈","short":"디스플레이 모듈","base":68000,"supply":52},"powercell":{"name":"배터리·기구 세트","short":"배터리·기구 세트","base":38000,"supply":48},"phone":{"name":"스마트폰","short":"스마트폰","base":690000,"demand":45,"elasticity":1.25,"bom":{"soc":1,"display":1,"powercell":1},"work":1.5,"conversion":57000,"research":13972500},"tablet":{"name":"태블릿","short":"태블릿","base":870000,"demand":26,"elasticity":1.25,"bom":{"soc":1,"display":2,"powercell":1},"work":2,"conversion":68000,"research":10179000},"laptop":{"name":"노트북","short":"노트북","base":1540000,"demand":17,"elasticity":1.25,"bom":{"soc":2,"display":2,"powercell":2},"work":3,"conversion":124000,"research":11781000},"watch":{"name":"웨어러블","short":"웨어러블","base":290000,"demand":25,"elasticity":1.25,"bom":{"soc":1,"display":1,"powercell":1},"work":1,"conversion":31000,"research":3262500},"monitor":{"name":"모니터","short":"모니터","base":410000,"demand":23,"elasticity":1.25,"bom":{"display":2,"powercell":1},"work":1.75,"conversion":41000,"research":4243500},"tv":{"name":"TV","short":"TV","base":1120000,"demand":12,"elasticity":1.25,"bom":{"soc":1,"display":3,"powercell":2},"work":3,"conversion":84000,"research":6048000},"camera":{"name":"카메라","short":"카메라","base":890000,"demand":15,"elasticity":1.25,"bom":{"soc":2,"display":1,"powercell":1},"work":2.75,"conversion":98000,"research":6007500},"console":{"name":"게임기","short":"게임기","base":540000,"demand":18,"elasticity":1.25,"bom":{"soc":2,"powercell":2},"work":2,"conversion":62000,"research":4374000},"smarthome":{"name":"스마트홈","short":"스마트홈","base":235000,"demand":25,"elasticity":1.25,"bom":{"soc":1,"powercell":1},"work":1.25,"conversion":20000,"research":2643750}},
    "categories": {"phone":["바형 스마트폰","폴더블 스마트폰","카메라폰","러기드폰","게이밍 스마트폰"],"tablet":["소형 태블릿","크리에이터 태블릿","교육용 태블릿","산업용 태블릿","전자책 태블릿"],"laptop":["울트라북","워크스테이션","게이밍 노트북","교육용 노트북","2-in-1 노트북"],"watch":["스마트워치","피트니스 밴드","스마트 링","러기드 워치","헬스케어 패치"],"monitor":["사무용 모니터","고주사율 모니터","울트라와이드","포터블 모니터","색보정 모니터"],"tv":["보급형 LCD TV","OLED TV","미니 LED TV","라이프스타일 TV","상업용 디스플레이"],"camera":["미러리스","액션캠","브이로그 카메라","보안 카메라","웹캠"],"console":["거치형 콘솔","휴대용 콘솔","하이브리드 콘솔","복각 콘솔","클라우드 게임 단말"],"smarthome":["스마트 허브","실내 센서","스마트 도어벨","로봇 청소기 컨트롤러","스마트 조명 컨트롤러"]},
    "firms": [["코어웨이브","애플리케이션 프로세서"],["루멘 패널","고해상도 디스플레이"],["온셀 에너지","배터리·기구"],["라온 모바일","대중형 스마트폰"],["미라 디바이스","태블릿 생태계"],["이온 컴퓨팅","고성능 노트북"]],
    "siteNames": {"office":"디바이스 설계 사무실","works":"동부 전자 조립장","store":"부품 보관 센터","wharf":"전자 유통 센터","annex":"신뢰성 시험동"},
    "channels": [{"name":"파인 전자전문점","fee":0.09,"reach":1.22,"capacity":30},{"name":"링크 통신유통","fee":0.15,"reach":1.55,"capacity":64}],
    "technologies": ["표준 기판 설계","저전력 회로","자동 광학 검사","온디바이스 추론"],
    "shock": {"name":"단말 교체 주기","detail":"신규 통신 규격 보급으로 단말과 프로세서 수요가 늘어납니다."},
    "chain": "모바일 SoC → 스마트폰",
    "capitalScale": 2,
    "labels": {"officeDesc":"모바일·컴퓨팅 기기를 설계하고 통신사와 전자 전문점을 통해 판매합니다.","missionHints":{"1":"모바일 SoC 등 첫 품목의 투입 자원을 거래소에서 확보하세요.","2":"스마트폰 또는 직접 설계한 품목의 작업을 지시하세요."},"prototype":"시제품 개발","rawTab":"전자 부품 조달","missionIssue":"전자 부품 필요"},
    "workflow": {"tierLabel":"제품 사양","tierNames":{"entry":"보급형 사양","mid":"표준 사양","flagship":"고성능 사양"},"finishLabel":"조립 규격","finishNames":{"standard":"표준 조립","fine":"정밀 조립","artisan":"강화 내구 조립"},"stages":["기판·패널 조립","펌웨어 설정","동작 검수"]}
  },
  "dining": {
    "name": "요식업",
    "label": "요식업",
    "icon": "dining",
    "color": "sage",
    "description": "식당의 주방에서 조리하고 홀이나 배달망으로 판매합니다. 팔리지 않은 당일 메뉴는 폐기합니다.",
    "raw": ["produce","protein","sauce"],
    "products": ["meal","noodle","grill","burger","soup","sushi","salad","dessert","drink"],
    "goods": {"produce":{"name":"채소·곡물 식재료","short":"채소·곡물 식재료","base":1600,"supply":95},"protein":{"name":"육류·단백질 식재료","short":"육류·단백질 식재료","base":2900,"supply":71},"sauce":{"name":"소스·향신료","short":"소스·향신료","base":900,"supply":82},"meal":{"name":"식사 메뉴","short":"식사 메뉴","base":14000,"demand":74,"elasticity":1.25,"bom":{"produce":1,"protein":1,"sauce":1},"work":0.5,"conversion":1700,"research":466200},"noodle":{"name":"면 요리","short":"면 요리","base":12500,"demand":58,"elasticity":1.25,"bom":{"produce":2,"sauce":1},"work":0.5,"conversion":2300,"research":326250},"grill":{"name":"그릴 요리","short":"그릴 요리","base":31500,"demand":37,"elasticity":1.25,"bom":{"produce":1,"protein":2,"sauce":2},"work":1,"conversion":4300,"research":524475},"burger":{"name":"버거·샌드위치","short":"버거·샌드위치","base":13500,"demand":32,"elasticity":1.25,"bom":{"produce":2,"protein":1,"sauce":1},"work":0.5,"conversion":2000,"research":194400},"soup":{"name":"탕·전골","short":"탕·전골","base":18900,"demand":24,"elasticity":1.25,"bom":{"produce":1,"protein":2,"sauce":1},"work":0.75,"conversion":2400,"research":204120},"sushi":{"name":"일식","short":"일식","base":24500,"demand":19,"elasticity":1.25,"bom":{"produce":2,"protein":2,"sauce":1},"work":1,"conversion":3900,"research":209475},"salad":{"name":"샐러드·건강식","short":"샐러드·건강식","base":13300,"demand":27,"elasticity":1.25,"bom":{"produce":3,"sauce":1},"work":0.5,"conversion":1700,"research":161595},"dessert":{"name":"디저트","short":"디저트","base":10700,"demand":25,"elasticity":1.25,"bom":{"produce":2,"sauce":1},"work":0.5,"conversion":1350,"research":120375},"drink":{"name":"카페 음료","short":"카페 음료","base":6500,"demand":26,"elasticity":1.25,"bom":{"produce":1,"sauce":1},"work":0.25,"conversion":650,"research":76050}},
    "categories": {"meal":["한식 정식","덮밥","비빔밥 세트","도시락","카레 플레이트"],"noodle":["생면 파스타","국물면","냉면","볶음면","라멘"],"grill":["스테이크","바비큐 플래터","숯불 닭구이","생선구이","철판구이"],"burger":["수제버거","치킨버거","채식버거","파니니","클럽 샌드위치"],"soup":["국밥","순두부찌개","샤브샤브","매운탕","부대찌개"],"sushi":["모둠초밥","회덮밥","돈카츠","오코노미야키","가이세키 코스"],"salad":["곡물 볼","비건 샐러드","포케","닭가슴살 샐러드","저탄수 도시락"],"dessert":["조각 케이크","와플","푸딩","빙수","파르페"],"drink":["에스프레소 음료","밀크티","과일 에이드","스무디","핸드드립 커피"]},
    "firms": [["한들 청과","농산물 도매"],["고운 정육","신선 육류"],["담미 식자재","소스·향신료"],["소담 한상","직장인 점심"],["바다 면옥","생면 전문점"],["모닥 그릴","저녁 외식"]],
    "siteNames": {"office":"항만 골목 식당","works":"역전 2호점","store":"식재료 냉장고","wharf":"배달 거점","annex":"메뉴 개발 주방"},
    "channels": [{"name":"해원 테이블 예약망","fee":0.035,"reach":1.05,"capacity":32},{"name":"바로한끼 배달","fee":0.19,"reach":1.7,"capacity":72}],
    "technologies": ["기본 조리법","저온 조리","주방 동선 표준화","정밀 온도 제어"],
    "shock": {"name":"상권 축제","detail":"항만 축제 방문객으로 점심 메뉴와 식재료 주문이 늘어납니다."},
    "chain": "채소·곡물 식재료 → 식사 메뉴",
    "mode": "service",
    "freight": 0.14,
    "capitalScale": 0.5,
    "batch": [1,5,12,24],
    "trade": {"requireRetailListing":false,"exportDemand":0,"exportFee":0,"foreignName":"아시아 식재료 시장"},
    "routes": ["새벽 식자재 배송","항공 냉장 배송","냉장 컨테이너"],
    "labels": {"production":"주방 운영","sku":"메뉴","make":"조리 지시","manufactured":"메뉴 조리 완료","factory":"분점","rival":"경쟁 식당","built":"추가 주방","line":"주방 설비 확장","factoryDesc":"좌석과 조리 설비를 갖춘 식당 분점입니다.","contract":"단체 주문 납품","rawTab":"식재료 발주","productTab":"메뉴 판매","retailChannel":"예약·배달 제휴","units":"인분","missionSteps":["첫 식당 임대","첫 식재료 발주","첫 메뉴 조리","첫 주문 판매","분점 확장","누적 이익 달성"],"officeDesc":"식당의 주방에서 조리하고 홀이나 배달망으로 판매합니다. 팔리지 않은 당일 메뉴는 폐기합니다.","missionHints":{"1":"채소·곡물 식재료 등 첫 품목의 투입 자원을 거래소에서 확보하세요.","2":"식사 메뉴 또는 직접 설계한 품목의 작업을 지시하세요.","0":"지도에서 항만 골목 식당을 선택해 임대하세요.","4":"역전 2호점을 확보해 운영 규모를 늘리세요."},"leaseBtn":"식당 임대","requiresOffice":"먼저 식당을 임대하세요.","leased":"식당 임대 계약","office":"식당","rivalDesc":"같은 고객층을 두고 경쟁하며 판매량에 맞춰 운영 계획을 조정합니다.","lineCount":"설비 확장 횟수","conversion":"조리비","marketLead":"식재료 공급처와 냉장 운송 비용을 비교하세요.","costHelp":"조리 시 식재료와 조리비를 투입합니다.","queue":"주방 주문 대기열","facilityCount":"운영 거점","build":"추가 주방 개설","builtNews":"추가 주방 개장","prototype":"메뉴 테스트","missionIssue":"식재료 필요"},
    "workflow": {"tierLabel":"메뉴 구성","tierNames":{"entry":"단품","mid":"정식","flagship":"코스"},"finishLabel":"조리 방식","finishNames":{"standard":"기본 조리","fine":"저온 조리","artisan":"손질·숙성 강화"},"stages":["전처리","가열·조리","플레이팅"]}
  },
  "apparel": {
    "name": "의류",
    "label": "의류",
    "icon": "shirt",
    "color": "sage",
    "description": "원단과 부자재를 조달해 컬렉션을 만들고 편집숍과 패션 플랫폼에 입점합니다.",
    "raw": ["textile","lining","notion"],
    "products": ["top","bottom","outer","knit","dress","sportswear","workwear","accessory","bag"],
    "goods": {"textile":{"name":"원단 재단분","short":"원단 재단분","base":8200,"supply":76},"lining":{"name":"안감·보강재","short":"안감·보강재","base":4500,"supply":53},"notion":{"name":"봉제 부자재","short":"봉제 부자재","base":2200,"supply":68},"top":{"name":"상의","short":"상의","base":49000,"demand":49,"elasticity":1.25,"bom":{"textile":1,"notion":1},"work":1,"conversion":10500,"research":1080450},"bottom":{"name":"하의","short":"하의","base":79000,"demand":35,"elasticity":1.25,"bom":{"textile":2,"lining":1,"notion":1},"work":1.5,"conversion":13300,"research":1244250},"outer":{"name":"아우터","short":"아우터","base":169000,"demand":20,"elasticity":1.25,"bom":{"textile":3,"lining":2,"notion":2},"work":2.5,"conversion":31000,"research":1521000},"knit":{"name":"니트웨어","short":"니트웨어","base":79000,"demand":25,"elasticity":1.25,"bom":{"textile":2,"notion":1},"work":1.5,"conversion":13500,"research":888750},"dress":{"name":"원피스·수트","short":"원피스·수트","base":149000,"demand":17,"elasticity":1.25,"bom":{"textile":3,"lining":1,"notion":2},"work":2.25,"conversion":25000,"research":1139850},"sportswear":{"name":"스포츠웨어","short":"스포츠웨어","base":68000,"demand":26,"elasticity":1.25,"bom":{"textile":2,"lining":1,"notion":1},"work":1.25,"conversion":11000,"research":795600},"workwear":{"name":"작업복","short":"작업복","base":91000,"demand":20,"elasticity":1.25,"bom":{"textile":2,"lining":2,"notion":2},"work":1.75,"conversion":14000,"research":819000},"accessory":{"name":"패션 소품","short":"패션 소품","base":38000,"demand":26,"elasticity":1.25,"bom":{"textile":1,"notion":1},"work":0.75,"conversion":6700,"research":444600},"bag":{"name":"가방","short":"가방","base":89000,"demand":21,"elasticity":1.25,"bom":{"textile":2,"lining":1,"notion":2},"work":1.75,"conversion":14900,"research":841050}},
    "categories": {"top":["셔츠","티셔츠","폴로 셔츠","후드티","블라우스"],"bottom":["데님 팬츠","슬랙스","조거 팬츠","치노 팬츠","스커트"],"outer":["재킷","코트","바람막이","다운 재킷","트렌치코트"],"knit":["풀오버","가디건","터틀넥","니트 베스트","니트 원피스"],"dress":["데일리 원피스","이브닝 드레스","투피스","정장 수트","점프슈트"],"sportswear":["러닝웨어","트레이닝복","요가웨어","수영복","사이클링 저지"],"workwear":["현장 조끼","방풍 작업복","정비복","조리복","유니폼"],"accessory":["캡 모자","스카프","장갑","넥타이","양말"],"bag":["토트백","백팩","크로스백","더플백","슬링백"]},
    "firms": [["실마루 직물","의류 원단"],["해솔 안감","안감·심지"],["스티치 부자재","단추·지퍼"],["플레인 웨어","일상복"],["데님하우스","프리미엄 하의"],["오브제 스튜디오","시즌 아우터"]],
    "siteNames": {"office":"항만 패턴실","works":"봉제 작업장","store":"원단 창고","wharf":"패션 출고 센터","annex":"샘플 개발실"},
    "channels": [{"name":"옷장 편집숍","fee":0.16,"reach":1.25,"capacity":25},{"name":"모드온 패션몰","fee":0.23,"reach":1.72,"capacity":54}],
    "technologies": ["기본 패턴","입체 재단","디지털 마커 배치","무봉제 접합"],
    "shock": {"name":"시즌 컬렉션 흥행","detail":"상의 주문과 주력 원단 발주가 동시에 늘어납니다."},
    "chain": "원단 재단분 → 상의",
    "labels": {"officeDesc":"원단과 부자재를 조달해 컬렉션을 만들고 편집숍과 패션 플랫폼에 입점합니다.","missionHints":{"1":"원단 재단분 등 첫 품목의 투입 자원을 거래소에서 확보하세요.","2":"상의 또는 직접 설계한 품목의 작업을 지시하세요."},"prototype":"샘플 제작","rawTab":"원단·부자재 발주","missionIssue":"원단·부자재 필요"},
    "workflow": {"tierLabel":"컬렉션 구성","tierNames":{"entry":"기본 라인","mid":"시즌 라인","flagship":"디자이너 라인"},"finishLabel":"봉제 방식","finishNames":{"standard":"표준 봉제","fine":"정밀 봉제","artisan":"수작업 마감"},"stages":["원단 재단","봉제","검품·포장"]}
  },
  "audio": {
    "name": "음향",
    "label": "음향",
    "icon": "audio",
    "color": "sage",
    "description": "드라이버와 음향 회로를 조합해 스피커·마이크·헤드폰·이어폰을 출시합니다.",
    "raw": ["transducer","dsp","housing"],
    "products": ["speaker","mic","headphone","earbud","amp","dac","mixer","recorder","streamer"],
    "goods": {"transducer":{"name":"음향 변환 소자","short":"음향 변환 소자","base":18000,"supply":66},"dsp":{"name":"오디오 DSP","short":"오디오 DSP","base":14500,"supply":52},"housing":{"name":"음향 하우징","short":"음향 하우징","base":9600,"supply":60},"speaker":{"name":"스피커","short":"스피커","base":179000,"demand":30,"elasticity":1.25,"bom":{"transducer":2,"dsp":1,"housing":1},"work":2,"conversion":23000,"research":2416500},"mic":{"name":"마이크","short":"마이크","base":139000,"demand":26,"elasticity":1.25,"bom":{"transducer":1,"dsp":1,"housing":1},"work":1.5,"conversion":18500,"research":1626300},"headphone":{"name":"헤드폰","short":"헤드폰","base":198000,"demand":32,"elasticity":1.25,"bom":{"transducer":2,"dsp":1,"housing":2},"work":2,"conversion":20900,"research":2851200},"earbud":{"name":"이어폰","short":"이어폰","base":119000,"demand":42,"elasticity":1.25,"bom":{"transducer":2,"dsp":1,"housing":1},"work":1,"conversion":10700,"research":2249100},"amp":{"name":"앰프","short":"앰프","base":290000,"demand":16,"elasticity":1.25,"bom":{"dsp":2,"housing":2},"work":2.5,"conversion":33000,"research":2088000},"dac":{"name":"DAC·오디오 인터페이스","short":"DAC·오디오 인터페이스","base":230000,"demand":18,"elasticity":1.25,"bom":{"dsp":3,"housing":1},"work":2,"conversion":27000,"research":1863000},"mixer":{"name":"믹서","short":"믹서","base":322000,"demand":11,"elasticity":1.25,"bom":{"transducer":1,"dsp":3,"housing":2},"work":3,"conversion":42000,"research":1593900},"recorder":{"name":"녹음기","short":"녹음기","base":187000,"demand":14,"elasticity":1.25,"bom":{"transducer":1,"dsp":2,"housing":1},"work":1.75,"conversion":23500,"research":1178100},"streamer":{"name":"재생·스트리밍 기기","short":"재생·스트리밍 기기","base":243000,"demand":12,"elasticity":1.25,"bom":{"dsp":2,"housing":2},"work":2.25,"conversion":29500,"research":1312200}},
    "categories": {"speaker":["북셸프 스피커","휴대형 스피커","사운드바","플로어 스탠딩","스튜디오 모니터"],"mic":["다이내믹 마이크","콘덴서 마이크","리본 마이크","핀 마이크","샷건 마이크"],"headphone":["모니터 헤드폰","무선 헤드폰","오픈형 헤드폰","게이밍 헤드셋","노이즈 캔슬링 헤드폰"],"earbud":["인이어 모니터","무선 이어폰","오픈형 이어폰","스포츠 이어폰","노이즈 캔슬링 이어폰"],"amp":["헤드폰 앰프","인티앰프","파워앰프","진공관 앰프","휴대용 앰프"],"dac":["USB DAC","포터블 DAC","보컬 인터페이스","멀티채널 인터페이스","측정용 인터페이스"],"mixer":["아날로그 믹서","디지털 믹서","라이브 믹서","팟캐스트 콘솔","DJ 믹서"],"recorder":["현장 녹음기","보이스 레코더","휴대용 멀티트랙","회의 녹음기","카메라 리코더"],"streamer":["네트워크 플레이어","블루투스 리시버","포터블 플레이어","턴테이블 프리앰프","멀티룸 허브"]},
    "firms": [["소노 다이내믹","드라이버·캡슐"],["클리어 실리콘","신호 처리 칩"],["오름 어쿠스틱","인클로저"],["루프 사운드","스피커 전문"],["보이스랩","녹음 장비"],["톤포지","개인 청취 기기"]],
    "siteNames": {"office":"음향 설계실","works":"동부 음향 조립장","store":"음향 부품 창고","wharf":"오디오 출고 센터","annex":"무향 측정실"},
    "channels": [{"name":"리슨 오디오숍","fee":0.085,"reach":1.2,"capacity":23},{"name":"사운드링크 프로유통","fee":0.16,"reach":1.48,"capacity":45}],
    "technologies": ["기본 음향 튜닝","위상 보정 DSP","자동 주파수 측정","적응형 잡음 억제"],
    "shock": {"name":"오디오 페스티벌","detail":"시연 행사로 스피커와 변환 소자 수요가 늘어납니다."},
    "chain": "음향 변환 소자 → 스피커",
    "labels": {"officeDesc":"드라이버와 음향 회로를 조합해 스피커·마이크·헤드폰·이어폰을 출시합니다.","missionHints":{"1":"음향 변환 소자 등 첫 품목의 투입 자원을 거래소에서 확보하세요.","2":"스피커 또는 직접 설계한 품목의 작업을 지시하세요."},"prototype":"음향 시제품 검증","rawTab":"음향 부품 발주","missionIssue":"음향 부품 필요"},
    "workflow": {"tierLabel":"제품 용도","tierNames":{"entry":"일상 청취","mid":"스튜디오","flagship":"레퍼런스"},"finishLabel":"음향 튜닝","finishNames":{"standard":"기본 응답","fine":"정밀 보정","artisan":"개별 캘리브레이션"},"stages":["유닛·회로 결합","음향 튜닝","출하 측정"]}
  },
  "studio": {
    "name": "게임 개발사",
    "label": "게임 개발사",
    "icon": "pad",
    "color": "sage",
    "description": "프로젝트에 개발·아트·QA 시간을 배정하고 타이틀을 완성해 스토어에서 디지털 이용권을 판매합니다.",
    "raw": ["devtime","art","compute"],
    "products": ["action","rpg","sim","strategy","racing","puzzle","horror","sports","adventure"],
    "goods": {"devtime":{"name":"개발 공수 슬롯","short":"개발 공수 슬롯","base":108000,"supply":53},"art":{"name":"아트 제작 슬롯","short":"아트 제작 슬롯","base":67000,"supply":45},"compute":{"name":"QA·빌드 시간","short":"QA·빌드 시간","base":21000,"supply":68},"action":{"name":"액션 게임","short":"액션 게임","base":69000,"demand":62,"elasticity":1.25,"bom":{"devtime":8,"art":5,"compute":4},"work":12,"conversion":720000,"research":1925100},"rpg":{"name":"롤플레잉 게임","short":"롤플레잉 게임","base":79000,"demand":44,"elasticity":1.25,"bom":{"devtime":10,"art":8,"compute":5},"work":16,"conversion":980000,"research":1564200},"sim":{"name":"시뮬레이션 게임","short":"시뮬레이션 게임","base":52000,"demand":33,"elasticity":1.25,"bom":{"devtime":7,"art":3,"compute":6},"work":10,"conversion":520000,"research":772200},"strategy":{"name":"전략 게임","short":"전략 게임","base":58000,"demand":16,"elasticity":1.25,"bom":{"devtime":7,"art":4,"compute":6},"work":13,"conversion":720000,"research":417600},"racing":{"name":"레이싱 게임","short":"레이싱 게임","base":65000,"demand":15,"elasticity":1.25,"bom":{"devtime":8,"art":6,"compute":5},"work":14,"conversion":830000,"research":438750},"puzzle":{"name":"퍼즐 게임","short":"퍼즐 게임","base":38000,"demand":19,"elasticity":1.25,"bom":{"devtime":5,"art":3,"compute":3},"work":8,"conversion":340000,"research":324900},"horror":{"name":"공포 게임","short":"공포 게임","base":57000,"demand":16,"elasticity":1.25,"bom":{"devtime":7,"art":6,"compute":5},"work":12,"conversion":650000,"research":410400},"sports":{"name":"스포츠 게임","short":"스포츠 게임","base":69000,"demand":15,"elasticity":1.25,"bom":{"devtime":8,"art":6,"compute":6},"work":15,"conversion":870000,"research":465750},"adventure":{"name":"어드벤처 게임","short":"어드벤처 게임","base":54000,"demand":18,"elasticity":1.25,"bom":{"devtime":7,"art":7,"compute":4},"work":11,"conversion":640000,"research":437400}},
    "categories": {"action":["오픈월드 액션","전술 액션","액션 어드벤처","격투","플랫포머"],"rpg":["오픈월드 RPG","파티 RPG","턴제 RPG","액션 RPG","던전 크롤러"],"sim":["경영 시뮬레이션","생활 시뮬레이션","도시 건설","교통 운영","농장 경영"],"strategy":["실시간 전략","턴제 전략","4X","타워 디펜스","전술 시뮬레이션"],"racing":["아케이드 레이싱","레이싱 시뮬레이션","카트 레이싱","오프로드","랠리"],"puzzle":["논리 퍼즐","물리 퍼즐","이스케이프 룸","매치 퍼즐","탐색 퍼즐"],"horror":["생존 공포","심리 공포","협동 공포","추리 공포","실험 공포"],"sports":["축구","농구","스포츠 경영","격투 스포츠","익스트림 스포츠"],"adventure":["포인트 앤 클릭","서사 어드벤처","비주얼 노벨","탐험 어드벤처","추리 어드벤처"]},
    "firms": [["개발 인력 풀","프로그래밍 공수 배정"],["아트 제작팀","아트·사운드 작업 배정"],["QA·빌드 서비스","테스트·배포 인프라 배정"],["레드시티 게임즈","오픈월드 액션"],["별빛 스튜디오","서사형 RPG"],["기어박스 랩","시스템 시뮬레이션"]],
    "siteNames": {"office":"소형 게임 스튜디오","works":"제2 개발 스튜디오","store":"에셋 관리실","wharf":"온라인 서비스 센터","annex":"엔진 연구소"},
    "channels": [{"name":"키포트 PC스토어","fee":0.24,"reach":1.45,"capacity":80},{"name":"콘솔웨이 마켓","fee":0.3,"reach":1.8,"capacity":120}],
    "technologies": ["기본 게임 엔진","월드 스트리밍","자동 빌드 파이프라인","동적 군중 AI"],
    "shock": {"name":"신작 쇼케이스","detail":"글로벌 쇼케이스로 액션 게임과 외주 인력 수요가 늘어납니다."},
    "chain": "개발·아트·QA 배정 → 디지털 출시",
    "mode": "digital",
    "batch": [1],
    "freight": 0,
    "licenseRun": 120,
    "trade": {"tariff":0,"exportDays":1,"exportFee":0,"foreignName":"글로벌 개발 파트너"},
    "routes": ["국내 계약","해외 우선 계약","해외 장기 계약"],
    "labels": {"production":"개발 스튜디오","sku":"게임 타이틀","make":"개발 착수","manufactured":"타이틀 출시","factory":"스튜디오","factoryDesc":"개발팀을 수용하는 스튜디오입니다.","rawTab":"인력·서비스 배정","productTab":"타이틀 판매","line":"개발팀 확충","dock":"계약 처리량","storage":"프로젝트 자원 한도","logistics":"자원 배정","export":"글로벌 키 판매","exportBtn":"해외 키 계약","rawSpend":"외주 자원 계약","exportHelp":"해외 이용권 계약 대금은 다음 영업일에 정산됩니다.","retailChannel":"스토어 입점","repeatTitle":"개발 일정","units":"단위","missionSteps":["스튜디오 임대","첫 자원 계약","첫 타이틀 출시","첫 이용권 판매","개발 거점 확장","누적 이익 달성"],"officeDesc":"프로젝트에 개발·아트·QA 시간을 배정하고 타이틀을 완성해 스토어에서 디지털 이용권을 판매합니다.","missionHints":{"1":"개발 인력 계약 등 첫 품목의 투입 자원을 거래소에서 확보하세요.","2":"액션 게임 또는 직접 설계한 품목의 작업을 지시하세요.","0":"지도에서 소형 게임 스튜디오을 선택해 임대하세요.","4":"제2 개발 스튜디오을 확보해 운영 규모를 늘리세요."},"leaseBtn":"스튜디오 임대","requiresOffice":"먼저 스튜디오을 임대하세요.","leased":"스튜디오 임대 계약","office":"스튜디오","rivalDesc":"같은 고객층을 두고 경쟁하며 판매량에 맞춰 운영 계획을 조정합니다.","lineCount":"설비 확장 횟수","marketLead":"개발 공수, 아트 제작 슬롯, QA·빌드 시간을 프로젝트 예산으로 배정합니다. 배정일이 되면 제작에 사용할 수 있습니다.","conversion":"개발비","costHelp":"개발을 시작하면 인력·에셋 계약과 프로젝트 예산을 투입합니다.","unitSpace":"단위당 자원 점유","daysTo":"배정 대기","firmIntro":"스튜디오가 인력과 에셋을 조달하고 출시한 타이틀로 고객 확보 경쟁을 벌입니다.","rival":"개발사","loading":"계약 승인 대기","route":"계약 경로","dockUpgrade":"자원 배정팀 확충","logisticsHelp":"부서별 확보량과 예약된 인력·서비스를 확인합니다.","queue":"개발 프로젝트","exportLimit":"해외 키 수요","stock":"배정 가능 수량","build":"개발동 설립","built":"개발동","builtNews":"개발동 개장","prototype":"기획·프로토타입","missionIssue":"인력·서비스 배정 필요","prototypeDue":"프로토타입 완료 예정","prototypeDone":"프로토타입 승인","prototypeWaiting":"프로토타입 제작 중","arrivalWork":"인력·서비스 배정 일정","arrival":"배정일","landed":"배정 비용","order":"배정 요청","delivered":"프로젝트 자원 배정 완료","shipment":"배정 및 정산 내역","holding":"배정된 수량","spaceHelp":"대기 중인 배정은 처리 한도에 따라 다음 영업일에도 진행됩니다.","materials":"인력·서비스","monthlyDigital":"프로젝트당 목표 1편을 등록합니다. 기획 승인과 인력 배정 후 제작을 시작하고 출시 후 스토어에서 판매합니다.","buyback":"자원 배정 취소","noCargo":"대기 중인 배정이 없습니다."},
    "workflow": {"tierLabel":"프로젝트 규모","tierNames":{"entry":"인디 프로젝트","mid":"중형 프로젝트","flagship":"대형 타이틀"},"finishLabel":"콘텐츠 범위","finishNames":{"standard":"핵심 플레이","fine":"캠페인과 부가 콘텐츠","artisan":"대규모 게임 세계"},"stages":["플레이 구현","레벨·콘텐츠 제작","QA·빌드와 출시"],"tierBom":{"entry":0.85,"mid":1.25,"flagship":1.7},"finishBom":{"standard":1,"fine":1.18,"artisan":1.4},"resourceRoutes":{"road":{"name":"사내 인력 예약","days":1,"freight":0},"express":{"name":"긴급 외주 배정","days":1,"freight":0},"sea":{"name":"장기 협업 예약","days":4,"freight":0}},"resourceRates":{"road":1,"express":1.3,"sea":0.83},"externalProvider":"글로벌 개발 파트너"}
  },
  "electronics": {
    "name": "전자제품",
    "icon": "chip",
    "color": "sage",
    "label": "전자제품 조립",
    "chain": "메모리 칩 → DDR 메모리 모듈",
    "description": "국제 반도체 시세와 납기가 조립 원가를 좌우합니다."
  },
  "furniture": {
    "name": "가구",
    "icon": "chair",
    "color": "amber",
    "label": "가구 제조",
    "chain": "원목 판재 → 업무용 책상",
    "description": "부피가 큰 자재와 긴 가공 시간이 창고와 라인 운영을 좌우합니다.",
    "raw": [
      "wood",
      "hardware",
      "fabric"
    ],
    "products": [
      "desk",
      "chair",
      "sofa"
    ],
    "goods": {
      "wood": {
        "space": 2,
        "name": "건조 원목 판재",
        "short": "원목 판재",
        "base": 31000,
        "supply": 64
      },
      "hardware": {
        "name": "가구용 철물 세트",
        "short": "철물",
        "base": 9000,
        "supply": 55
      },
      "fabric": {
        "name": "내장용 직물 롤",
        "short": "직물",
        "base": 23000,
        "supply": 39
      },
      "desk": {
        "space": 3,
        "name": "업무용 책상",
        "short": "책상",
        "base": 157000,
        "demand": 32,
        "elasticity": 1.3,
        "bom": {
          "wood": 2,
          "hardware": 2
        },
        "work": 1.5,
        "conversion": 15500
      },
      "chair": {
        "space": 2,
        "name": "패브릭 의자",
        "short": "의자",
        "base": 149000,
        "demand": 33,
        "elasticity": 1.5,
        "bom": {
          "wood": 1,
          "hardware": 2,
          "fabric": 1
        },
        "work": 1.5,
        "conversion": 17500,
        "research": 1030000
      },
      "sofa": {
        "space": 5,
        "name": "모듈형 소파",
        "short": "소파",
        "base": 348000,
        "demand": 13,
        "elasticity": 1.8,
        "bom": {
          "wood": 3,
          "hardware": 2,
          "fabric": 3
        },
        "work": 3.5,
        "conversion": 32000,
        "research": 2100000
      }
    },
    "firms": [
      [
        "해성 제재소",
        "건조 목재 가공"
      ],
      [
        "진영 철물",
        "가구용 하드웨어"
      ],
      [
        "대륙 방직",
        "산업 직물 공급"
      ],
      [
        "노바 퍼니처",
        "표준화 · 대량 생산"
      ],
      [
        "한울 리빙",
        "고품질 · 주문 가구"
      ],
      [
        "오비트 디자인",
        "신소재 · 제품 다각화"
      ]
    ],
    "shock": {
      "name": "오피스 재단장 열풍",
      "detail": "업무용 가구 주문과 건조 목재 매입이 급증합니다."
    },
    "freight": 1.65,
    "labels": {
      "officeDesc": "소형 작업실을 겸한 사무실에서 가구 제작과 판재 조달을 시작합니다.",
      "factoryDesc": "재단과 조립, 마감을 처리하는 가구 공장입니다.",
      "office": "사무실·작업실",
      "missionHints": {
        "1": "거래소에서 원목 판재와 철물 세트를 발주하세요.",
        "2": "판재와 철물이 입고되면 생산 관리에서 책상 제작을 지시하세요."
      }
    }
  },
  "foods": {
    "name": "식품",
    "icon": "jar",
    "color": "coral",
    "label": "식품 가공",
    "chain": "곡물 포대 → 곡물 스낵 박스",
    "description": "낮은 단위 마진과 빠른 생산 회전이 현금 흐름을 좌우합니다.",
    "raw": [
      "grain",
      "pack",
      "fruit"
    ],
    "products": [
      "snack",
      "bar",
      "gift"
    ],
    "goods": {
      "grain": {
        "name": "혼합 곡물 포대",
        "short": "곡물",
        "base": 16000,
        "supply": 78
      },
      "pack": {
        "name": "식품 포장재 묶음",
        "short": "포장재",
        "base": 6500,
        "supply": 75
      },
      "fruit": {
        "name": "건조 과일 원료",
        "short": "과일 원료",
        "base": 18500,
        "supply": 39
      },
      "snack": {
        "name": "곡물 스낵 박스",
        "short": "곡물 스낵",
        "base": 48000,
        "demand": 63,
        "elasticity": 0.92,
        "bom": {
          "grain": 1,
          "pack": 1
        },
        "work": 0.5,
        "conversion": 5400
      },
      "bar": {
        "name": "과일 에너지바 박스",
        "short": "에너지바",
        "base": 94000,
        "demand": 39,
        "elasticity": 1.17,
        "bom": {
          "grain": 1,
          "pack": 2,
          "fruit": 1
        },
        "work": 1,
        "conversion": 9800,
        "research": 680000
      },
      "gift": {
        "name": "프리미엄 선물 세트",
        "short": "선물 세트",
        "base": 139000,
        "demand": 20,
        "elasticity": 1.6,
        "bom": {
          "grain": 2,
          "pack": 2,
          "fruit": 2
        },
        "work": 1.5,
        "conversion": 12000,
        "research": 1640000
      }
    },
    "firms": [
      [
        "해성 곡산",
        "곡물 제분 공급"
      ],
      [
        "진영 패키징",
        "식품 포장재"
      ],
      [
        "대륙 농산",
        "과일 건조 가공"
      ],
      [
        "노바 푸드",
        "대량 생산 · 원가 관리"
      ],
      [
        "한울 식품",
        "고품질 · 기능성 식품"
      ],
      [
        "오비트 키친",
        "신상품 · 선물 시장"
      ]
    ],
    "shock": {
      "name": "급식 납품 수요 급증",
      "detail": "대규모 급식 계약으로 곡물 원료와 스낵 주문이 급증합니다."
    },
    "freight": 0.72,
    "labels": {
      "missionSteps": ["사무실 임대","첫 자재 조달","첫 식품 가공","첫 제품 판매","생산 거점 확장","누적 이익 달성"],
      "manufactured": "식품 가공 완료",
      "officeDesc": "소형 식품 작업장을 갖춘 사무실에서 시제품 가공과 도매 거래를 시작합니다.",
      "factoryDesc": "혼합과 가공, 포장 라인을 갖춘 식품 공장입니다.",
      "missionHints": {
        "1": "거래소에서 혼합 곡물과 식품 포장재를 발주하세요.",
        "2": "곡물과 포장재 입고 후 생산 관리에서 곡물 스낵을 지시하세요."
      }
    }
  }
},
  "company": "플레이어 기업",
  "region": "해원항 산업지구",
  "calendar": {"epoch":"2026-01-05T00:00:00Z","dayMs":86400000,"speeds":[3600,1800,900],"speedLabels":["1×","2×","4×"],"hours":24,"minutes":60},
  "finance": {"startingCash":80000000,"loanUnit":20000000,"creditLimit":80000000,"annualInterest":0.074,"year":365,"history":60,"logLimit":120,"goalProfit":20000000},
  "goods": {
    "chip":{"name":"메모리 칩","short":"메모리","base":22000,"supply":60,"volatility":1.35},
    "board":{"name":"인쇄 회로 기판","short":"회로 기판","base":11500,"supply":54,"volatility":0.95},
    "case":{"name":"알루미늄 섀시","short":"섀시","base":8200,"supply":44,"volatility":0.8},
    "ram":{"name":"DDR 메모리 모듈","short":"메모리 모듈","base":98000,"demand":44,"elasticity":1.35,"bom":{"chip":2,"board":1},"work":1,"conversion":6500},
    "ssd":{"name":"산업용 SSD","short":"산업용 SSD","base":151000,"demand":28,"elasticity":1.15,"bom":{"chip":3,"board":1,"case":1},"work":1.5,"conversion":11000,"research":1350000},
    "pc":{"name":"엣지 컴퓨터","short":"엣지 컴퓨터","base":265000,"demand":16,"elasticity":1.45,"bom":{"chip":4,"board":3,"case":2},"work":2.5,"conversion":18500,"research":2650000}
  },
  "raw":["chip","board","case"],"products":["ram","ssd","pc"],
  "sites":[
    {"id":"office","name":"항만 소형 사무실","type":"office","x":13,"y":11,"price":2500000,"daily":42000,"work":4,"dock":8,"storage":100,"zone":"중앙 업무지구"},
    {"id":"works","name":"동부 조립 공장","type":"factory","x":18,"y":11,"price":11500000,"daily":125000,"work":18,"dock":5,"storage":90,"zone":"동부 공업지구"},
    {"id":"store","name":"부두 보세 창고","type":"warehouse","x":18,"y":16,"price":7400000,"daily":68000,"work":0,"dock":26,"storage":440,"zone":"해원 물류단지"},
    {"id":"plot","name":"서부 산업 부지","type":"land","x":8,"y":11,"price":4200000,"daily":18000,"work":0,"dock":0,"storage":0,"zone":"서부 개발구역"},
    {"id":"wharf","name":"남항 물류 터미널","type":"terminal","x":13,"y":20,"price":16900000,"daily":115000,"work":0,"dock":52,"storage":680,"zone":"남항 자유무역구"},
    {"id":"annex","name":"북부 연구 공장","type":"factory","x":18,"y":6,"price":18500000,"daily":157000,"work":26,"dock":10,"storage":130,"zone":"북부 산업단지"},
    {"id":"semicon","name":"해성 반도체","type":"supplier","firm":"hae","x":8,"y":6,"zone":"서부 공업지구"},
    {"id":"pcb","name":"진영 정밀회로","type":"supplier","firm":"jin","x":13,"y":6,"zone":"북부 산업단지"},
    {"id":"metal","name":"대륙 금속","type":"supplier","firm":"dae","x":8,"y":16,"zone":"해원 물류단지"},
    {"id":"nova","name":"노바 일렉트로닉스","type":"rival","firm":"nova","x":23,"y":6,"zone":"동부 공업지구"},
    {"id":"han","name":"한울 시스템","type":"rival","firm":"han","x":23,"y":11,"zone":"동부 공업지구"},
    {"id":"orbit","name":"오비트 테크","type":"rival","firm":"orbit","x":23,"y":16,"zone":"동부 공업지구"}
  ],
  "build":{"price":8400000,"work":15,"storage":80,"dock":6,"daily":88000},
  "trade":{"requireRetailListing":true,"lots":[5,15,30,60],"fx":1380,"fxPull":0.08,"fxNoise":0.009,"exportPremium":1.16,"exportDemand":0.63,"exportFee":3400,"exportDays":3,"importStock":150,"importOutput":40,"importCost":0.69,"tariff":0.055,"foreignName":"가오슝 무역상사","resaleDiscount":0.78,"contractDiscount":0.86,"wholesaleCoverage":1.25,"contractLead":1,
    "routes":{"road":{"name":"내륙 트럭","days":1,"freight":1600},"express":{"name":"특급 화물","days":1,"freight":6000},"sea":{"name":"해상 수입","days":5,"freight":1050}},
    "crossDock":2,"exportLot":8
  },
  "planning":{"monthlyFactor":4,"monthlyLimit":2000,"targets":[0,10,30,60],"ceilings":[1,1.2,1.5,2],"initialCeiling":1.2,"routes":["cost","time"]},"operations":{"batch":[2,5,10,20],"lineCost":3200000,"lineWork":6,"dockCost":1800000,"dockGain":8,"maxUpgrade":4,"upgradeDaily":15000,"wipLimit":90,"retailShares":[1,0.5,0],"qualityBase":1,"qualityStep":0.03},
  "market":{"initialStockDays":1.4,"smooth":0.26,"minPrice":0.52,"maxPrice":3.8,"stockDays":1.6,"scarcity":0.7,"minRatio":0.1,"rawDemandMemory":0.28,"initialRawUse":0.88,"priceWeights":[0.85,1,1.15,1.35],"priceSensitivity":3.7,"inertia":0.24,"exposure":0.35,"loyaltyRate":0.12,"retailPressure":0.26,"outsideShare":0.45,"trendPoints":28,"outsidePrice":1,"qualityWeight":1.8},
  "ai":{"cash":47000000,"supplierCash":28000000,"reserve":4000000,"factoryDaily":115000,"mineDaily":75000,"extractionCost":0.48,"stockTarget":4,"maxOrder":40,"dock":55,"storage":650,"strategyDays":6,"switchCost":0.17,"riskPenalty":0.12,"expandCost":5800000,"expandWork":5,"expandCooldown":24,"expandLoad":0.8,"launchCost":980000,"coveragePenalty":0.12,"financeDays":10,"lowCoverage":1.4,"exportRatio":0.35,"launchDays":14,"priceAdjust":0.15,"inventoryTarget":2.6,"minMargin":0.13,"initialInput":20,"initialProduct":12,
    "firms":[
      {"id":"hae","name":"해성 반도체","raw":"chip","capacity":62,"style":"메모리 웨이퍼 가공"},
      {"id":"jin","name":"진영 정밀회로","raw":"board","capacity":53,"style":"기판 전문 공급"},
      {"id":"dae","name":"대륙 금속","raw":"case","capacity":42,"style":"비철금속 정밀 가공"},
      {"id":"nova","name":"노바 일렉트로닉스","product":"ram","capacity":16,"risk":0.72,"quality":0.99,"markup":1.18,"style":"원가 우위 · 대량 생산"},
      {"id":"han","name":"한울 시스템","product":"ssd","capacity":20,"risk":0.43,"quality":1.12,"markup":1.34,"style":"고품질 · 안정 조달"},
      {"id":"orbit","name":"오비트 테크","product":"pc","capacity":18,"risk":0.86,"quality":1.06,"markup":1.25,"style":"신시장 · 제품 다각화"}
    ]},
  "economy":{"interval":[11,21],"first":8,"base":1,"cycleLength":80,"cycleAmplitude":0.08,"foreignVolatility":0.11,
    "events":[
      {"id":"fire","name":"공장 화재","detail":"복구 기간 중 해당 업체의 일일 생산 능력이 감소합니다.","duration":7,"factor":0.18,"weight":3},
      {"id":"shortage","name":"데이터센터 증설","detail":"서버용 메모리 수요가 급증해 시장의 칩 재고를 흡수합니다.","duration":10,"factor":1.85,"drain":34,"weight":4},
      {"id":"glut","name":"공급사 증산","detail":"추가 가동으로 한 공급사의 원자재 출하량이 늘어납니다.","duration":9,"factor":2.2,"weight":4},
      {"id":"boom","name":"설비투자 호황","detail":"기업 고객의 신규 장비 구매가 증가합니다.","duration":13,"factor":1.48,"weight":3},
      {"id":"slump","name":"경기 침체","detail":"구매 연기로 국내외 완제품 주문이 줄어듭니다.","duration":14,"factor":0.67,"weight":3},
      {"id":"crash","name":"신용 경색 · 대공황","detail":"소비와 수출 주문이 급감하고 미판매 재고가 쌓입니다.","duration":19,"factor":0.34,"weight":1}
    ]},
  "map":{"width":37,"height":26,"center":[14,12],"tile":10,"zoom":[1,1.25,1.6,2],"initialZoom":2,"pan":9,"maxFrame":0.045,"renderScale":2,"roadsX":[5,10,15,20,25,30],"roadsY":[3,8,13,18],"waterX":32,"waterY":22,"seed":1948,"trafficMs":3200,"trafficSpacing":7,"railY":2,"labelLift":2.2},
  "ui":{"workSetPrice":"판매가 적용","workEnterPrice":"판매가 직접 입력 (원)","workPriceInvalid":"판매가를 1원 이상의 정수로 입력하세요.","workPriceSaved":"판매가를 적용했습니다.","workApplyMarketPrice":"목표가 연동으로 전환","workFixedPrice":"고정 판매가","workMarketLinkedPrice":"목표가 연동 중","workPriceMode":"현재 가격 방식","workSaleRecordHelp":"이 화면이 추가된 뒤의 정산 내역을 표시합니다.","workPlanStart":"다음 작업 준비","workDigitalRetailHelp":"스토어 판매가를 정하고 판매를 시작하세요. 영업일을 진행하면 수요에 따라 이용권 판매가 정산됩니다.","workDiningRetailHelp":"홀과 배달 판매 조건을 확인하세요. 조리한 메뉴는 같은 영업일에 정산되므로 조리 전에 가격을 적용하세요.","productWorkspace":"제품 운영","rawMarket":"자재 거래소","workDesign":"설계","workInputs":"조달","workBuild":"개발·제작","workSales":"판매","workDesignHint":"사양과 예상 비용 확인","workInputsHint":"보유·입고·부족 수량 확인","workBuildHint":"개발 일정과 작업 대기열","workSalesHint":"가격 설정과 판매 정산","workDesignNew":"새 제품 설계","workDesignSection":"기본 사양","workDesignReview":"개발 전 확인","workDesignAdvanced":"가격 기준 · 추가 기술","workOfficeDesign":"사업장을 임대하면 설계와 발주를 시작할 수 있습니다.","workLease":"사업장 임대 보기","workAdvance":"다음 영업일","workDevelopmentStart":"개발 시작","workDevelopmentFinish":"개발 완료일","workPrototypeHelp":"개발 중에도 조달을 진행할 수 있습니다. 완료일이 되면 제작이 가능합니다.","workBudgetNow":"지금 지불","workBuildEstimate":"예상 단위 제작 원가","workBuildCost":"제작 시작 비용","workDomesticEstimate":"예상 국내 정산 단가","workMoneyHelp":"예상 원가는 현재 조달 시세로 계산합니다. 판매 정산액에는 유통 수수료가 반영됩니다.","workInputsNow":"부족분 주문","workInputReview":"조달 목록","workBatchEstimate":"준비할 제작 수량","workBatchHelp":"선택한 수량의 제작에 필요한 자원을 계산합니다. 보유량과 입고 예정량을 뺀 수량만 주문합니다.","workOnHand":"보유","workIncoming":"입고 예정","workNeed":"필요","workOrderable":"이번 주문","workShort":"미확보","workFindRoute":"조달 기준","workFast":"빠른 도착","workCheap":"낮은 총비용","workSupplyShort":"현재 공급량으로 모두 주문할 수 없습니다. 가능한 수량과 남은 부족분을 확인하세요.","workPartOrder":"가능한 수량만 주문","workOrdered":"주문 완료","workOrderingTotal":"주문 합계","workCashLeft":"주문 후 현금","workArrives":"공급처 도착 예정","workCapacityHelp":"표시된 날짜는 운송 예정일입니다. 하역 한도나 창고 공간에 따라 입고가 늦어질 수 있습니다.","workDockLoad":"하역 처리 한도","workFreeSpace":"현재 보관 여유","workStorageWarning":"운송 중 물량과 이번 주문을 모두 보관할 공간이 부족합니다. 일부는 하역 대기할 수 있습니다.","workIncomingNone":"입고 예정 물량이 없습니다.","workInputsReady":"필요량 확보","workWaitingDelivery":"입고 대기","workInputOptions":"자재 거래소에서 직접 주문","workOrderHint":"경로별 도착 예정일, 비용, 가용량을 비교하고 필요한 수량을 주문하세요.","workManualQty":"직접 주문 수량","workUseShortage":"현재 부족량 입력","workPurchaseReceipt":"최근 주문","workApproval":"발주 확정","workGoodsUnavailable":"이 경로에 주문할 수량이 없습니다.","workOrderMax":"최대 주문 가능","workPrototypeActive":"개발 진행 중","workStageReady":"제작 가능","workStageInProgress":"제작 진행 중","workAssembly":"제작 시설 확보","workProductionQty":"이번 제작 수량","workProductionStart":"제작 지시","workProductionQueued":"작업을 대기열에 추가했습니다.","workRemaining":"남은 작업량","workWorkPerDay":"하루 작업 능력","workQueueAhead":"전체 대기 중인 공수","workEstDays":"예상 작업일","workWaitingForSpace":"보관 공간이 부족해 완료품을 꺼낼 수 없습니다. 재고를 판매하거나 보관 공간을 확보하세요.","workPlanQty":"월간 목표 수정","workPlanExplain":"월간 목표는 준비된 물량을 영업일마다 자동 투입합니다. 수동으로 지시한 수량도 목표에 포함됩니다. 0으로 설정하면 자동 투입을 끕니다.","workSalesStock":"판매 가능 재고","workSalesCount":"누적 판매량","workSalesProceeds":"누적 정산액","workNoSale":"아직 이 제품의 판매 정산 내역이 없습니다.","workLatestSale":"최근 판매 정산","workNetPerUnit":"수수료 차감 단가","workMarginPerUnit":"단위 매출총이익","workRetail":"국내 유통","workWholesale":"기업 납품","workExport":"해외 판매","workDigitalRetail":"스토어 판매","workDigitalStock":"판매 가능 이용권","workRetailHelp":"가격과 유통사를 정하고 판매를 시작하세요. 영업일을 진행하면 수요와 경쟁에 따라 판매가 정산됩니다.","workRetailOn":"자동 판매 중","workRetailOff":"판매 미등록","workList":"국내 판매 시작","workUnlist":"국내 판매 일시중지","workListed":"판매를 등록했습니다. 다음 영업일부터 정산됩니다.","workUnlisted":"판매를 일시중지했습니다.","workCompanyChannel":"유통사를 바꾸면 회사의 모든 제품에 적용됩니다.","workRateHelp":"목표가 연동을 선택하면 현재 목표가에 이 배율을 곱해 판매가를 계산합니다.","workMarketBenchmark":"카테고리 시장가","workForecastDemand":"카테고리 예상 수요","workSalesEmpty":"아직 판매할 재고가 없습니다. 제작·입고 상황을 확인하세요.","workSaleQty":"판매 수량","workSettleNow":"즉시 입금","workSettleAfter":"정산 예상액","workEarliestSettlement":"가장 빠른 정산일","workPendingShip":"진행 중인 해외 판매","workSendWholesale":"납품 계약 확정","workSentWholesale":"납품 대금이 입금됐습니다.","workSendExport":"해외 판매 확정","workSentExport":"해외 판매가 접수됐습니다.","workNoSalesBuyer":"현재 구매 가능한 수량이 없습니다.","workInputStudio":"인력·서비스","workBuildStudio":"프로토타입·제작","workSalesStudio":"출시·판매","workStudioInputPanel":"제작 자원 배정","workStudioInputsNow":"배정 요청","workStudioOrderHelp":"사내 인력과 외주를 배정하는 데 필요한 비용과 대기일을 비교하세요.","workStudioDelayHelp":"표시된 배정일은 계약 기준입니다. 일일 배정 한도에 따라 실제 사용 가능일이 늦어질 수 있습니다.","workStudioAllocations":"배정 대기","workStudioOrderTotal":"배정 비용 합계","workStudioArrives":"배정 예정일","workStudioOrdered":"배정 요청 완료","workStudioNoIncoming":"대기 중인 배정이 없습니다.","workStudioRemaining":"미배정","workStudioWarehouse":"현재 자원 여유","workStudioStart":"타이틀 제작 지시","workStudioLaunch":"스토어 페이지 열기","workStudioListing":"스토어 판매 시작","workStudioListed":"스토어 판매를 등록했습니다. 영업일이 지나면 판매가 정산됩니다.","workDiningBuild":"메뉴 테스트·조리","workDiningStock":"오늘 준비한 메뉴","workDiningRetail":"홀·배달 판매","workDiningWarning":"조리한 메뉴는 당일에 판매됩니다. 남은 메뉴는 다음 영업일에 폐기됩니다.","workDiningList":"홀·배달 판매 시작","workOpenSales":"판매 화면 열기","workProductionHelp":"자재와 제작 비용은 작업을 대기열에 넣을 때 차감됩니다. 영업일이 지나면 순서대로 제작됩니다.","workInvalidQty":"표시된 범위 안에서 정수 수량을 입력하세요.","workSalesRecorded":"정산 기록","workAdvanced":"세부 설정","legacyRegionPort":"해원항","productionStage":"현재 공정","projectResources":"프로젝트 인력·서비스","projectAssign":"배정 요청","resourceProvider":"배정처","resourceRate":"배정 단가","resourceReady":"배정 가능","prototypeMarket":"개발이 완료되면 판매 조건을 설정할 수 있습니다.","workflowText":"제작 과정","nextAction":"다음 할 일","missionAssign":"프로젝트 배정","siteGoalText":"첫 사업장을 확보해 사업을 시작하세요.","flashNext":"다음 단계","milestoneDone":"완료한 경영 목표","regionSelect":"창업 지역","missionBoard":"미션","missionIssue":"원자재 조달 필요","missionGoals":"경영 목표","missionDesign":"첫 제품 설계","missionClear":"완료","prototype":"제품 개발","prototypeQueued":"개발 일정 등록","prototypeDue":"개발 완료 예정","prototypeStarted":"개발을 시작했습니다.","prototypeDays":"개발 기간","prototypeDone":"제품 개발 완료","prototypeWaiting":"개발 대기","monthly":"월간 반복 생산","monthlyQuantity":"월간 목표 수량","monthlyQueued":"이번 달 투입","monthlyHint":"목표 수량을 영업일에 나눠 자동 투입합니다. 재고나 공수가 부족하면 다음 영업일에 다시 시도합니다.","monthlyLimit":"허용 범위 안의 월간 목표 수량을 입력하세요.","monthlySaved":"월간 생산 계획을 저장했습니다.","monthlyDigital":"미출시 게임은 월간 목표 1개로 개발 대기열에 자동 등록됩니다.","singleBatch":"즉시 추가 투입","forecast":"추천 비율 적용","forecastUsed":"시장가와 유통 수수료를 기준으로 추천 비율을 적용했습니다.","forecastBasis":"시장가·품질·유통 수수료 기준","revenueChart":"누적 매출","profitChart":"누적 순이익","cashChart":"현금 잔액","periodChart":"재무 추이","chartMore":"하루를 진행하면 추세가 표시됩니다.","dayProgress":"오늘 진행률","materialReady":"확보 완료","materialMissing":"보유 / 필요","monthChart":"최근 영업일","loanAmount":"거래 금액 (원)","creditAvailable":"남은 대출 한도","repaymentAvailable":"현재 상환 가능액","invalidLoanAmount":"1원 이상을 입력하세요.","limitExceeded":"남은 대출 한도를 초과했습니다.","principalExceeded":"남은 대출 원금을 초과했습니다.","loanAmountHint":"금액을 입력한 뒤 대출 또는 상환을 선택하세요.","dragWindow":"제목줄을 끌어 창 이동","spaceHint":"스페이스바","researchCount":"완료한 프로젝트","techLimit":"설계에 최대 {count}개 기술을 적용할 수 있습니다.","noUnlockedTech":"연구를 완료한 기술이 여기에 표시됩니다.","tutorial":"튜토리얼","guideBack":"이전","guideNext":"다음","guideClose":"건너뛰기","guideDone":"완료","guideOpen":"메뉴 열기","guideProgress":"진행 단계","guideFacility":"필요 시설","emptyCatalog":"아직 등록한 제품이 없습니다. 첫 제품을 직접 설계하세요.","designFirst":"첫 제품 설계","paused":"일시정지","treeLocked":"선행 단계 필요","treeReady":"시작 가능","treeHint":"아이콘을 선택하면 프로젝트를 시작할 수 있습니다.","gameSettings":"게임 설정","fullscreen":"전체 화면","exitFullscreen":"전체 화면 닫기","fullUnavailable":"이 화면에서는 전체 화면을 열 수 없습니다.","mapLegendOpen":"시설·지도 도구","startFromRecipe":"설계의 자재 명세를 열고 필요한 수량을 확인하세요.","startProduction":"등록한 제품을 생산 대기열에 넣으세요.","guideMaterials":"최소 배치 투입량","siteMenu":"시설 목록","design":"제품 설계","development":"연구·조직","designName":"제품명","newDesign":"설계 등록","designHelp":"사양을 선택하면 예상 원가와 판매가가 바뀝니다.","family":"카테고리","subtype":"세부 카테고리","tier":"제품 등급","finish":"마감 품질","appliedTech":"적용 기술","targetMargin":"목표 매출총이익률","costRatio":"목표 원가율","designFee":"설계 등록비","workRequired":"필요 공수","designPrice":"목표 판매가","designReady":"등록된 설계","pricingBasis":"가격 설정 기준","pricingValue":"비율 (%)","emptyDesign":"등록한 설계가 없습니다.","sameName":"사용 중인 제품명입니다.","invalidName":"제품명을 입력하세요.","badMargin":"허용 범위 안에서 원가율 또는 마진을 설정하세요.","noTech":"선행 연구를 먼저 완료하세요.","researchTree":"제품 기술","companyTree":"회사 조직","prerequisites":"선행 단계","noRequirements":"바로 시작 가능","startProject":"프로젝트 시작","underway":"진행 중","projectBusy":"진행 중인 프로젝트가 있습니다.","daysRequired":"소요 기간","doneProject":"개발 완료","retailChannel":"유통사","channelFee":"판매 수수료","channelReach":"고객 도달 배율","channelLimit":"일일 판매 한도","listPrice":"현재 판매가","disposed":"당일 메뉴 폐기","released":"출시 완료","alreadyReleased":"이미 개발 중이거나 출시된 타이틀입니다.","digitalInfo":"타이틀마다 한 번 개발합니다. 출시 후 매일 이용권을 판매할 수 있습니다.","retailInfo":"선택한 유통사는 매출에서 수수료를 받고 고객 도달 범위와 일일 판매 한도를 결정합니다.","allocatedCost":"예상 판매량 기준 단위 원가","industry":"업종","techHint":"연구·조직에서 추가 기술을 개발할 수 있습니다.","priceNote":"목표가는 단위 원가 기준입니다. 실제 순수익에는 유통 수수료와 운영비가 반영됩니다.","digitalReference":"개발비 배분 기준 판매량","projectPrice":"프로젝트 예산","serviceHelp":"판매하고 남은 당일 메뉴는 다음 영업 시작 시 폐기됩니다.","menuHold":"예약 납품용 보관","directDispatch":"주문 인도","designSaved":"설계를 등록했습니다.","researchStarted":"프로젝트를 시작했습니다.","techBase":"기본 기술","skuPrefix":"model-","previewCost":"예상 단위 원가","channelNet":"수수료 차감 단가","setupTitle": "회사 설립", "setupEn": "COMPANY REGISTRATION", "setupHint": "회사와 첫 사업 분야를 정하세요.", "companyName": "회사명", "placeholder": "예: 해원산업", "defaultName": "해원산업", "sector": "사업 분야", "funding": "창업 자금", "climate": "초기 경기", "establish": "회사 설립하기", "cancelSetup": "현재 회사로 돌아가기", "setupValidation": "회사명을 입력하세요.", "sitePreview": "창업 예정지", "setupId": "HW / 01", "startRegion": "해원항", "startDistrict": "산업지구", "sectorOverview": "주력 공급망", "startingSite": "첫 사업장", "sectorList": "업종 선택", "previewTitle": "해원항 산업지구", "fundingHint": "자기자본", "namedCompany": "운영 기업", "productGroup": "제조업", "supplyCapacity": "입고량",
    "title":"PORTSIDE | 항만 기업 경영","kicker":"산업 운영 본부","overview":"운영 현황","map":"산업 지도","market":"상품 거래소","production":"생산 관리","logistics":"물류 센터","finance":"재무 장부","firms":"기업 정보","news":"산업 통신","industry":"산업","network":"네트워크","manage":"경영","system":"시스템","download":"실행본 내려받기","save":"저장","saved":"저장됨","saveFail":"기기 저장 공간을 확인하세요.","reset":"새 회사","resetConfirm":"현재 회사를 지우고 처음부터 시작할까요?","credit":"자금","debt":"차입금","income":"누적 순이익","clock":"운영 시계","pause":"일시정지","play":"시간 진행","next":"하루 진행","day":"일차","dayUnit":"일","units":"개","perday":"개/일","money":"원","man":"만","eok":"억","workUnit":"공수/일","warehouseUnit":"칸","capacity":"작업 능력","dock":"하역 능력","storage":"창고 용량","usedStorage":"점유 공간","zone":"권역","daily":"일일 고정비","cost":"취득 비용","lease":"임대 보증금","site":"시설 정보","owned":"자사 시설","available":"입주 가능","partner":"외부 기업","office":"사무실","factory":"공장","warehouse":"창고","land":"산업 부지","terminal":"터미널","supplier":"공급사","rival":"제조사","leaseBtn":"사무실 임대","buy":"시설 확보","build":"조립동 건설","built":"조립동","chooseSite":"지도에서 시설을 선택하세요.","requiresOffice":"먼저 소형 사무실을 임대하세요.","shortCash":"가용 자금이 부족합니다.","duplicate":"이미 확보한 시설입니다.","intro":"소형 사무실을 임대해 첫 조립 라인을 여세요.","mapSub":"해원항 · 대한민국","live":"운영 중","standby":"대기","mapLegend":"시설 범례","pan":"이동","drag":"드래그","zoomIn":"확대","zoomOut":"축소","center":"본사로 이동","close":"닫기","pulse":"시장 동향","pulseSub":"직전 거래일 대비","item":"품목","price":"시장가","change":"등락률","trend":"가격 추이","allMarket":"거래소 열기","feed":"산업 속보","allNews":"전체 기록","status":"운영 진단","exchangeRate":"원/달러","normal":"안정","events":"경기 상황","mission":"경영 목표","missionSteps":["사무실 임대","첫 자재 조달","첫 제품 조립","첫 제품 판매","생산 거점 확장","누적 이익 달성"],"missionHints":["지도에서 소형 사무실의 임대 조건을 확인하세요.","거래소에서 메모리 칩 10개와 회로 기판 5개를 확보하세요.","자재 입고 후 생산 관리에서 메모리 모듈 5개를 지시하세요.","재고에 판매가를 지정하고 하루를 진행하세요.","산업 지도에서 공장을 확보하거나 부지에 조립동을 건설하세요.","가격과 가동률을 조정해 목표 순이익을 달성하세요."],"complete":"목표 달성","inspect":"시설 보기","go":"열기","rawTab":"원자재 조달","productTab":"완제품 판매","amount":"수량","order":"발주","foreign":"해외","local":"국내","import":"수입","tariff":"관세","freight":"운임","landed":"도착 원가","daysTo":"운송 일수","stock":"가용 재고","outOfStock":"공급사 재고가 부족합니다.","input":"보유 자재","research":"제품 개발","queue":"작업 대기열","make":"생산 지시","missing":"필요한 자재가 부족합니다.","queueFull":"작업 대기열 한도에 도달했습니다.","materials":"자재 명세","conversion":"가공비","noJobs":"대기 중인 작업이 없습니다.","line":"라인 증설","dockUpgrade":"하역장 확장","max":"증설 한도에 도달했습니다.","capacityNeed":"공장 또는 조립동이 필요합니다.","needsLand":"먼저 산업 부지를 확보하세요.","locked":"제품 개발이 필요합니다.","invalid":"거래 조건을 다시 확인하세요.","cashflow":"현금 흐름","borrow":"운영자금 대출","repay":"원금 상환","limit":"대출 한도","interest":"연 이율","ledger":"거래 내역","balance":"현금 잔액","amountMoney":"금액","noHistory":"거래가 없습니다.","date":"영업일","description":"항목","sale":"국내 판매","export":"수출","exportBtn":"수출 선적","exportEmpty":"수출할 완제품이 부족합니다.","pricePolicy":"국내 판매가","priceHelp":"판매 배율은 기본 품목의 시장가와 자체 설계 품목의 목표가에 적용됩니다. 판매 대금은 매일 정산됩니다.","margin":"예상 단위 마진","costBasis":"평균 원가","inTransit":"운송 중","shipment":"화물 명세","arrival":"도착 예정","backlog":"하역 대기","noCargo":"운송 중인 화물이 없습니다.","finished":"완제품 재고","reason":"최근 판단","quality":"품질 지수","cash":"보유 현금","activeProduct":"주력 품목","capacityShort":"생산 능력","firmIntro":"업체별 조달과 재고, 판매가가 매일 시장에서 경쟁합니다.","initialReason":"초기 거래망 확보","supplyReason":"재고와 자금에 맞춰 출하","switchReason":"예상 마진·경쟁 강도에 따라 주력 품목 변경","investReason":"가동률 상승에 대응해 조립 라인 증설","launchReason":"개발비 집행 후 신규 제품 출시","waitReason":"운영자금 보전을 위해 발주 축소","orderReason":"판매 속도와 납기 기준으로 안전재고 확보","reduceReason":"재고 누적으로 생산 감축","initialNews":"해원항 거래소 개장","initialDetail":"소재 공급사와 제조사가 거래를 시작했습니다.","typeMarket":"시장","typeCompany":"기업","typeOps":"운영","leased":"사무실 임대 계약","acquired":"시설 매입","builtNews":"조립동 준공","purchased":"자재 발주","delivered":"화물 입고","manufactured":"제품 조립 완료","upgrade":"설비 투자","expenses":"임차료·설비 유지비","interestPaid":"차입 이자","insolvent":"지급 불능","failedHelp":"현금과 남은 신용 한도로 운영비를 충당할 수 없습니다.","autoLoan":"긴급 운영자금 차입","shipped":"수출 대금 회수","sold":"국내 판매 정산","marketRecovery":"시장 충격 종료","route":"운송 경로","working":"작업 진행","spaceBlock":"창고 포화","inputBlock":"자재 부족","idle":"생산 대기","loaded":"생산 진행","portBlock":"하역 적체","daysLeft":"잔여 일수","unitPrice":"자재 단가","total":"발주 총액","priceIndex":"시장 가격 지수","priceIndexHelp":"원자재·완제품 기준가 평균","volume":"전일 판매","business":"영업 현황","emptyFeed":"기록이 없습니다.","journal":"산업 일지","filterAll":"전체","assets":"운영 자산","facilityCount":"보유 시설","speed":"진행 속도","costHelp":"자재와 가공비는 생산 지시 시 투입합니다.","spaceHelp":"입고 대기 화물은 다음 영업일에 다시 하역합니다.","storageBusy":"창고에 완제품을 보관할 공간이 부족합니다.","exportPrice":"수출 단가","exportHelp":"해외 수요 한도 내에서 선적하고 운송 완료 시 대금을 회수합니다.","exportLimit":"해외 잔여 수요","creditHelp":"운영비 결제 시 잔여 신용 한도에서 자동 차입합니다.","target":"목표 순이익","ready":"개발 완료","sku":"생산 품목","progress":"잔여 작업","firmLink":"기업 장부 보기","lineCount":"라인 증설 횟수","dockCount":"하역장 확장 횟수","logisticsHelp":"발주처의 거리·운송 방식과 보유 시설의 일일 하역 한도가 입고일을 결정합니다.","mapTitle":"해원항 산업 지도","ticker":"원자재 시세","workspace":"운영 콘솔","overviewEn":"OPERATIONS OVERVIEW","dayTag":"DAY","mapTag":"DISTRICT MAP","marketTag":"MARKET WATCH","feedTag":"INDUSTRY WIRE","inspectorTag":"PROPERTY","goalTag":"MILESTONE","mapCode":"HW · 01","regionEn":"HAEWON INDUSTRIAL PORT","systemOnline":"시스템 연결됨","overviewHint":"산업 지도와 거래 현황","companyTag":"PORTSIDE INDUSTRIES","landUse":"시설 용도","selected":"선택","marketSummary":"시장 지수","notTrading":"거래 대기","downloadFail":"실행본을 생성할 수 없습니다. HTTP 서버에서 다시 시도하세요.","currency":"₩","exportRoute":"해원항 → 해외 바이어","source":"출발지","profitHelp":"판매원가와 일일 운영비를 반영합니다.","navigation":"메뉴","more":"자세히","holding":"보유량","queueAhead":"예상 입고","goalTip":"단계별 경영 과제","officeDesc":"소규모 전자제품 조립과 국내외 자재 거래를 시작할 수 있습니다.","factoryDesc":"조립 라인과 자재 보관 공간을 갖춘 생산 시설입니다.","warehouseDesc":"입고 처리량과 재고 보관 공간을 늘립니다.","landDesc":"매입 후 조립동을 건설할 수 있는 산업용 부지입니다.","terminalDesc":"대량 수입 화물의 하역과 보관에 적합합니다.","supplierDesc":"원자재를 생산해 해원항 시장에 공급합니다.","rivalDesc":"같은 시장에서 자재를 구매하고 완제품을 판매합니다.","est":"거래소 기준","stockUnit":"개","officeId":"HW–01","siteIdPrefix":"HW–","localRoute":"항만 내륙망","mapCoords":"항만 좌표","officeMark":"P","supplierMark":"S","rivalMark":"C","availableMark":"+","selectedMark":"◆","notStarted":"입주 전","note":"거래 메모","taxAmount":"수입 관세","rate":"판매 배율","supply":"공급량","demand":"수요량","dayPrefix":"D","pauseLabel":"정지","finishState":"경영 목표를 모두 달성했습니다.","mobileMenu":"메뉴 열기","bankruptMsg":"운영 종료","rawSpend":"자재 매입","fixed":"고정비","marketing":"판매 현황","productionHelp":"작업은 지시 순서대로 진행됩니다.","arrivalWork":"입고 처리","marketLead":"거래처와 운송 방식을 선택해 실제 도착 원가를 비교하세요.","chipIcon":"IC","ssdIcon":"SSD","pcIcon":"PC","ramIcon":"DDR","boardIcon":"PCB","caseIcon":"AL","welcome":"입주를 시작하세요","noStocks":"보유 중인 재고가 없습니다.","zoom":"지도 배율","pending":"대기","saleMargin":"매출총이익","marketDemand":"전일 구매 수요","full":"창고 부족","mapUnit":"블록","tickerSeparator":"·","minus":"−","plus":"+","goalPosition":"현재 단계","newsTime":"영업일","compactLocale":"ko-KR","sceneCode":"HW / PORT","cashShort":"가용 현금","goalNav":["map","market","production","market","map","finance"],"planning":"운영 계획","repeatTitle":"반복 생산","repeatHelp":"영업일마다 자재와 라인 여유를 확인해 선택한 배치를 한 번 투입합니다.","disabled":"사용 안 함","replenish":"자동 자재 조달","replenishHelp":"보유량과 입고 예정량의 합이 목표보다 낮으면 운임·관세 포함 상한가 안에서 발주합니다.","targetStock":"목표 재고","ceiling":"도착 원가 상한","costPriority":"최저 원가 우선","timePriority":"최단 납기 우선","reference":"기준가","dailyBatch":"일일 배치","autofill":"자동 발주","planOn":"반복 생산 중","pickSite":"지도 시설 선택","shareTitle":"국내 소매 배정","shareLabels":["전량 소매 판매","절반 소매 판매","수출·납품용 보관"],"shareHelp":"남은 물량은 재고로 보관하며 수출하거나 다른 제조사에 납품할 수 있습니다.","contract":"기업 간 납품","buyer":"납품처","contractLimit":"추가 매입 의향","contractUnit":"계약 단가","contractBtn":"납품 계약","contractHelp":"상대 기업의 예상 판매량, 도착 예정 재고, 운영자금에 따라 구매 한도가 달라집니다.","buyback":"공급사에 재판매","buybackHelp":"창고에 남은 원자재를 국내 공급사에 되팔아 공간을 확보합니다.","resaleUnit":"재매입 단가","buybackLimit":"재매입 한도","loading":"수출 하역 대기","readyShip":"선적","retired":"영업 중단","restructure":"재무 구조조정","insolvencyDetail":"지급 불능으로 신규 발주와 생산을 중단했습니다. 기존 재고와 미수금은 정산됩니다.","noBuyer":"구매 가능 수량을 초과했습니다.","unitSpace":"개당 적재 공간","sourceName":"Portside","downloadName":"portside.html","fileName":"PORTSIDE","keyHint":"W A S D","tickerEmpty":"거래소 개장","noDebt":"상환할 차입금이 없습니다.","unitCost":"개당 원가","supplierStatus":"공급 현황","buildReady":"건설 가능","viewMap":"지도 보기","eventsUntil":"종료 예정","warehouseHint":"재고 · 가공 중 제외","dailyDemand":"예상 일일 수요","firmChoice":"기업 선택","navGroups":[["overview","production","market","logistics"],["development","finance","firms","news"]],"groupNames":["워크스페이스","기업 운영","산업 네트워크"],"navEnglish":{"design":"PRODUCT DESIGN","development":"RESEARCH & ORGANIZATION","map":"DISTRICT MAP","market":"COMMODITY EXCHANGE","production":"PRODUCTION CONTROL","logistics":"PORT LOGISTICS","finance":"FINANCIAL LEDGER","firms":"CORPORATE NETWORK","news":"INDUSTRY WIRE"}}
};
