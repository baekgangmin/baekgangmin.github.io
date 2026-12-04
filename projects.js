// 포트폴리오에 올릴 프로젝트 목록. 새 프로젝트는 이 배열에 하나 더 넣으면 홈 카드와 상세 페이지가 같이 생긴다.
// video: 유튜브 주소나 assets/video/파일.mp4 를 넣으면 영상 칸이 채워짐 (비워두면 "영상 준비 중")
// download: 빌드 zip 주소 (비워두면 버튼이 "빌드 준비 중"으로 보임)
window.PROFILE = {
  name: "백경민",
  role: "게임 개발자 · Unity",
  intro: "Unity로 액션부터 수집 게임까지 만들어 왔습니다. AI 도구를 적극적으로 쓰되, 손맛과 분위기는 직접 다듬습니다.",
  github: "https://github.com/baekgangmin",
  itch: "https://baekgangmin.itch.io",
  // 첫 화면 한 줄: [앞, 강조(청록), 뒤]. 배경은 프로젝트들의 hero 그림이 차례로 바뀜
  motto: ["기획부터 그림 · 소리 · 코드까지, ", "한 판을 끝까지", " 만듭니다."],
  headline: ["플레이어가 ", "직접 느끼는 재미", "를 만듭니다."],
  skills: [
    { t: "게임플레이 · 전투", items: ["액션 전투 · 패링 · 회피", "보스 · 몬스터 패턴", "절차적 맵 생성", "수집 · 성장 루프"] },
    { t: "그래픽 · 이펙트", items: ["커스텀 셰이더 (셀 셰이딩 · 외곽선)", "플립북 · 파티클 이펙트", "그림체 통일 · 아트 방향", "UI 디자인"] },
    { t: "AI 협업 제작", items: ["VARCO 3D → Blender · AccuRig", "VARCO Sound 효과음 · 음악", "Claude Code · Unity MCP", "자동 플레이 촬영"] },
    { t: "빌드 · 배포", items: ["용량 최적화 (1.8GB → 326MB)", "텍스처 · 메시 압축", "Git LFS 관리", "itch.io 배포 · 트레일러"] }
  ],
  stack: ["Unity 6", "URP", "C#", "Input System", "Blender", "AccuRig", "VARCO 3D", "VARCO Sound", "Claude Code", "Unity MCP", "Git LFS"],
  // 홈 영상 칸: 첫 번째가 크게
  reels: [
    { title: "원귀록 — 트레일러", desc: "궁궐 마을에서 귀의 세계로, 연못의 원귀와 열세 궁녀까지.", video: "https://youtu.be/uhkl6XBqwtI", len: "1분 15초" },
    { title: "Shroomaze — 트레일러", desc: "매번 새로 생기는 숲속 미로.", video: "https://youtu.be/tsbrh-GNfFA", len: "45초" }
  ]
};

window.PROJECTS = [
  {
    id: "wongwirok",
    title: "원귀록",
    subtitle: "문턱 너머",
    tagline: "조선 궁궐과 귀의 세계를 오가며 원귀를 베는 수묵화풍 3인칭 액션",
    status: "개발 중 · 2스테이지까지 플레이 가능",
    featured: true,
    period: "2026.10 – 2026.12 (약 8주)",
    team: "1인 개발",
    engine: "Unity 6 (URP)",
    tools: ["C#", "Blender", "AccuRig", "VARCO 3D", "VARCO Sound", "Claude Code", "Unity MCP"],
    tags: ["3인칭 액션", "패링", "수묵화 셰이더", "플립북 이펙트"],
    cover: "assets/img/w_keyart.jpg",
    hero: "assets/img/w_keyart.jpg",
    accent: "#c8342b",   // 상세 페이지·카드에 쓰는 이 게임의 색
    font: "brush",       // 제목 글꼴: brush(붓글씨) · round(둥근) · 비우면 굵은 고딕
    video: "https://youtu.be/uhkl6XBqwtI",
    links: {
      github: "https://github.com/baekgangmin/Wongwirok",
      download: "https://baekgangmin.itch.io/wongwirok",
      play: "https://drive.google.com/file/d/1qMHj1E_hhkulZseV0AF3VQsmmusIq-20/view?usp=sharing"
    },
    controls: [
      ["W A S D", "걷기"], ["Shift", "달리기"], ["마우스", "둘러보기"], ["좌클릭", "베기 (3단 연속)"],
      ["우클릭", "막아 튕겨 내기 (패링)"], ["C", "구르기 (무적)"], ["E", "말 걸기 · 밧줄 묶기"]
    ],
    summary: [
      "《원귀록 — 문턱 너머》는 조선 궁궐을 배경으로, 인간 세계와 그 아래 거울처럼 붙어 있는 '귀의 세계'를 오가며 원한을 품고 죽은 귀신, 원귀를 베어 그 한을 풀어 주는 수묵화풍 3인칭 액션 게임입니다.",
      "플레이어는 귀신을 볼 수 있게 된 몸으로, 궁궐 마을의 작은 귀신 양기귀에게서 원귀들의 사연을 듣습니다. 연못가 나무나 우물 옆 기둥에 밧줄을 묶고 물속으로 뛰어들어 귀의 세계로 넘어가, 잡귀를 베어 양기를 모으고 원귀와 맞섭니다.",
      "전투는 3단 베기, 타이밍 패링, 무적 구르기를 중심으로 이루어지며, 원귀를 쓰러뜨리면 몸에 묶은 밧줄에 끌려 다시 인간 세계로 돌아옵니다. 모은 양기로 더 강한 나뭇가지(무기)를 얻어 다음 원귀에게 향합니다.",
      "연못에 잠긴 상궁, 불길 속에 갇혀 죽은 열세 궁녀… 원귀들은 모두 '진짜 원수는 따로 있다'는 듯한 말을 남깁니다. 원귀들의 한을 하나씩 풀어 가며, 궁궐 가장 깊은 곳에 숨은 진짜 연못귀신의 정체를 쫓는 것이 장기적인 목표입니다."
    ],
    features: [
      { t: "들어가는 기믹 · 끌려 나오는 연출", d: "연못가 나무에 밧줄을 감고 물로 걸어 들어가거나, 우물 옆 기둥에 밧줄을 묶고 뛰어들어 귀의 세계로 넘어갑니다. 보스를 쓰러뜨리면 그 밧줄을 당겨 마을로 끌려 나옵니다." },
      { t: "베고, 막고, 구른다", d: "3단 연속 베기와 마지막 타의 타격 멈춤, 타이밍 패링 뒤 반격, 무적 구르기. 달리기·구르기·패링 직후에는 각각 다른 특수 공격이 나갑니다." },
      { t: "수묵화 그림체", d: "직접 만든 셰이더로 셀 셰이딩과 먹 외곽선을 입히고, 나무·풀·불길은 카메라를 향해 도는 2D 그림판으로 만들었습니다." },
      { t: "손그림 플립북 이펙트", d: "불길, 불똥귀, 양기 덩이, 흙먼지가 몇 장짜리 그림을 넘기며 움직입니다." },
      { t: "몬스터마다 다른 공격", d: "부채꼴로 불을 뿜는 불똥귀, 좌우로 내려치는 소금 귀, 무리별로 할퀴기·잡기·불 뱉기를 하는 열세 궁녀." },
      { t: "양기 · 이야기 · 성장", d: "쓰러뜨린 귀신의 양기를 모아 나뭇가지(무기)를 바꿉니다. 마을의 양기귀가 스테이지마다 이야기를 들려줍니다." }
    ],
    sections: [
      { h: "참고한 게임과 방향 전환", body: [
        "처음에는 세키로 같은 실사풍 다크 액션을 목표로 했습니다. 그런데 혼자, AI로 만든 모델로 실사 질감과 조명을 맞추다 보니 원하는 분위기가 나오지 않았습니다.",
        "그래서 오카미의 수묵화·카툰풍 분위기를 참고해 그림체를 전부 바꿨습니다. 모델, 재질, 이펙트를 모두 다시 만들어야 해서 시간이 많이 들었고, 이 부분은 아쉬운 점이기도 합니다."
      ]},
      { h: "두 세계, 한 판의 흐름", body: [
        "마을에서 양기귀의 이야기를 듣고 → 귀의 세계에 들어가 → 잡몹을 베어 양기를 모으고 → 원귀와 싸운 뒤 → 밧줄을 당겨 마을로 돌아옵니다.",
        "귀의 세계에서 쓰러지면 양기의 절반을 잃고 마을로 돌아옵니다."
      ]},
      { h: "스테이지", body: [
        "1스테이지 · 연못 — 물손, 익사한 궁인, 도깨비불. 잡몹을 모두 베면 연못의 원귀가 떠올라 예고선 뒤 머리카락을 내리꽂고 물기둥으로 가둡니다.",
        "2스테이지 · 궁궐 침전 — 복도의 불똥귀와 소금 귀를 지나면, 누워 있는 대비를 둘러싼 열세 궁녀가 세 무리로 나뉘어 차례로 덤벼듭니다."
      ]},
      { h: "제작 파이프라인", body: [
        "VARCO 3D로 이미지를 3D 모델로 바꾸고 → Blender·AccuRig로 리깅하고 → Unity에서 전투·셰이더·이펙트를 만들었습니다.",
        "코드 작성과 버그 수정에는 Claude Code를 쓰고, Unity MCP로 에디터를 직접 조작해 점검과 정리를 했습니다. 소리는 VARCO Sound로 효과음 18종과 배경음악 4곡을 같은 프롬프트로 맞춰 만들었습니다."
      ]},
      { h: "문제 해결", body: [
        "귀의 세계로 넘어갈 때 Unity가 통째로 꺼지는 문제 → GPU Resident Drawer 설정이 원인이라 끄고 해결.",
        "AI 모델의 팔·소매가 꺾이는 문제 → Blender에서 소매와 손을 분리·보정하는 스크립트를 따로 만들어 해결.",
        "모델 뼈대가 앞뒤 반대로 붙는 문제 → 기준 자세를 바인드 자세로 바꾸고 좌우 연결을 맞바꿔 해결."
      ]},
      { h: "돌아보며", body: [
        "잘된 점: AI 에셋과 수묵화 셰이더로 혼자서도 통일된 그림체를 만든 것, 패링과 구르기로 손맛 있는 전투를 만든 것.",
        "아쉬운 점: 그림체를 전부 교체하느라 시간이 많이 들었고, 재미의 핵심인 들어가고 나오는 애니메이션을 원하는 만큼 완성하지 못했습니다."
      ]},
      { h: "앞으로", body: [
        "처음부터 다섯 스테이지로 기획했습니다. 누명을 쓴 별감 귀신의 훈련장, 무당의 몸주신이 있는 굿당, 진짜 연못귀신인 세자 귀신과의 최종전이 남아 있습니다.",
        "벼락 맞은 대추나무, 복숭아나무 같은 다음 무기 단계와, 두 세계를 두 사람이 나눠 맡는 협동 플레이도 해 보고 싶습니다."
      ]}
    ],
    beforeAfter: [
      { label: "1스테이지 물기둥 공격", before: "assets/img/w_before_pond.jpg", after: "assets/img/w_after_pond.jpg" },
      { label: "주인공", before: "assets/img/w_before_hero.jpg", after: "assets/img/w_after_hero.jpg" },
      { label: "나무", before: "assets/img/w_before_tree.jpg", after: "assets/img/w_after_tree.jpg" },
      { label: "마을 건물", before: "assets/img/w_before_bldg.jpg", after: "assets/img/w_village.jpg" }
    ],
    gallery: [
      { src: "assets/img/w_village.jpg", cap: "인간 세계 · 궁궐 마을" },
      { src: "assets/img/w_rope_tie.jpg", cap: "우물 옆 기둥에 밧줄 묶기" },
      { src: "assets/img/w_pond.jpg", cap: "1스테이지 · 연못" },
      { src: "assets/img/w_boss1.jpg", cap: "연못의 원귀" },
      { src: "assets/img/w_palace.jpg", cap: "2스테이지 · 궁궐" },
      { src: "assets/img/w_corridor.jpg", cap: "복도의 불길" },
      { src: "assets/img/w_imp.jpg", cap: "불똥귀 플립북" },
      { src: "assets/img/w_ladies.jpg", cap: "대비와 열세 궁녀" },
      { src: "assets/img/w_rope_pull.jpg", cap: "밧줄을 당겨 귀환" },
      { src: "assets/img/w_fire.jpg", cap: "불길 플립북" }
    ],
    timeline: [
      ["10.01", "컨셉 확정, 기획서 작성"],
      ["10.06", "핵심 전투 프로토타입 (이동·공격·회피·패링)"],
      ["10.07", "연못 맵 지형·물·안개 셰이더"],
      ["10.12", "VARCO 3D 에셋 파이프라인, 플레이어 모델 교체"],
      ["10.26", "잡몹·보스 Blender 리깅"],
      ["11.03", "검 공격 애니메이션, 리타겟팅 버그 해결"],
      ["11.10", "3단 연속 베기, 칼날 궤적"],
      ["11.11", "패링 중심 전투, 보스 패턴, 머리카락 촉수"],
      ["11.12", "특수 공격 4종, 구르기, 인간 세계, 밧줄로 세계 오가기"],
      ["11.13", "그림체 전환 — 셀 셰이딩, 수묵 산, 2D 나무"],
      ["11.17", "공통 프롬프트로 에셋 재생성, 주인공 재리깅"],
      ["11.20", "2D 수묵 이펙트, 도깨비불 플립북, 붓선 테두리"],
      ["11.23", "궁궐 건물·개울·다리 교체"],
      ["11.25", "양기 시스템, 양기귀 NPC, 사망 귀환, 붓 획 UI"],
      ["11.26", "2스테이지 — 우물 입장, 불똥귀, 소금 귀, 열세 궁녀"],
      ["11.27", "시작 화면, 메인 그림, 양기귀 이야기, 조작 안내"],
      ["12.03", "발표, 포트폴리오 정리"]
    ]
  },
  {
    id: "shroomaze",
    title: "Shroomaze",
    subtitle: "버섯 미로",
    tagline: "매번 새로 생기는 숲속 미로에서 제한시간 안에 색깔별 버섯을 모으는 수집 게임",
    status: "완성",
    period: "2026",
    team: "1인 개발",
    engine: "Unity 6 (URP)",
    tools: ["C#", "Blender", "VARCO 3D", "Claude", "Unity MCP"],
    tags: ["절차적 미로", "수집", "타임어택"],
    cover: "assets/img/s_title.jpg",
    hero: "assets/img/s_keyart.jpg",
    accent: "#8cc152",
    font: "round",
    video: "https://youtu.be/tsbrh-GNfFA",
    links: {
      github: "https://github.com/baekgangmin/Shroomaze",
      download: "https://baekgangmin.itch.io/shroomaze"
    },
    controls: [["W A S D", "이동"], ["카메라", "캐릭터를 자동으로 따라감"]],
    summary: [
      "마당에서 미닫이 문을 지나 미로에 들어가, 제한시간 안에 그날의 색(빨강 → 보라 → 금색) 버섯을 모으고, 시간이 끝날 때 미로 밖에 있으면 탈출 성공입니다.",
      "영화 <메이즈 러너>에서 영감을 받았습니다."
    ],
    features: [
      { t: "절차적 미로 생성", d: "재귀 백트래킹 알고리즘으로 라운드마다 완전히 새로운 미로를 만듭니다." },
      { t: "색깔별 누적 목표", d: "색마다 15개를 모아야 완료. 못 채우면 같은 색을 다시 도전하고, 이때 제한시간 1분 보너스." },
      { t: "즉시 클리어", d: "목표를 다 채우면 시간이 남아도 바로 마당으로 돌아오고, 캐릭터가 미로에 갇히지 않게 처리합니다." },
      { t: "시간 기반 판정", d: "제한시간이 끝나는 순간 미로 안/밖 위치로 성공과 실패를 가립니다." }
    ],
    sections: [
      { h: "구조", body: [
        "MazeGenerator(미로 생성) · MazeCycleManager(마당↔미로 상태 머신, 색 순환) · GameManager(수집 목표) · PlayerController · CameraFollow.",
        "상태 전환은 코루틴 기반 상태 머신으로, 이동은 CharacterController로 만들었습니다."
      ]}
    ],
    beforeAfter: [],
    gallery: [
      { src: "assets/img/s_hub.jpg", cap: "마당 전경" },
      { src: "assets/img/s_ui.jpg", cap: "재도전 보너스 안내와 색깔별 현황" },
      { src: "assets/img/s_clear.jpg", cap: "게임 클리어" }
    ],
    timeline: []
  },
  {
    id: "ridergame",
    title: "RiderGame",
    subtitle: "배달 라이더",
    tagline: "휴대폰으로 콜을 받아 손그림 마을을 달리는 배달 라이더 시뮬레이션",
    status: "준비 중",
    comingSoon: true,
    period: "2026",
    team: "1인 개발",
    engine: "Unity 6 (URP)",
    tools: ["C#"],
    tags: ["시뮬레이션", "휴대폰 UI"],
    cover: "",
    accent: "#f2a33a",
    links: { github: "https://github.com/baekgangmin/RiderGame", download: "" }
  }
];
