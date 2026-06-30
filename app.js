const STORAGE_KEY = "ddkk-ai-video-studio-state-v1";

const PIPELINE = [
  {
    id: "script",
    number: 1,
    name: "시나리오 각색",
    output: "각색 대본, 생성 난이도 표",
    automation: "LLM 프롬프트와 버전 저장",
  },
  {
    id: "shotlist",
    number: 2,
    name: "글콘티 + 브레이크다운",
    output: "샷 리스트 CSV, 길이 합계 검증",
    automation: "샷 ID와 컬럼 자동 검증",
  },
  {
    id: "storyboard",
    number: 3,
    name: "스토리보드 + 기준 비주얼",
    output: "캐릭터 시트, 배경, 소품, 에셋 리스트",
    automation: "레퍼런스 프롬프트와 시드 기록",
  },
  {
    id: "generation",
    number: 4,
    name: "이미지·영상 생성",
    output: "키프레임, 클립, 제작 원장",
    automation: "API 큐, 실패 재시도, 비용 집계",
  },
  {
    id: "audio",
    number: 5,
    name: "BGM + TTS",
    output: "대사 WAV, BGM, SFX, 라이선스 메모",
    automation: "화자·감정 기반 TTS 큐",
  },
  {
    id: "drive",
    number: 6,
    name: "Google Drive 보관",
    output: "DDKK 폴더, 프로젝트 JSON, 산출물 백업",
    automation: "Drive-ready 내보내기와 이어받기",
  },
  {
    id: "edit",
    number: 7,
    name: "영상 편집",
    output: "EDL, SRT, 렌더 체크리스트",
    automation: "샷 순서, 자막, ffmpeg 작업표",
  },
  {
    id: "review",
    number: 8,
    name: "검수 + 역추적 수정",
    output: "검수 코멘트, 재생성 큐",
    automation: "문제 유형별 되돌아갈 단계 추천",
  },
  {
    id: "publish",
    number: 9,
    name: "YouTube 업로드 + SEO",
    output: "제목, 설명, 태그, 챕터, AI 표시 메모",
    automation: "초안 업로드와 성과 리포트 준비",
  },
  {
    id: "improve",
    number: 10,
    name: "효율화 + 신기술 보고",
    output: "비용·시간 리포트, 모델 교체 제안",
    automation: "월간 KPI와 모델 변경 추적",
  },
];

const TEST_PROJECT = {
  project: {
    title: "리셋 라인",
    subtitle: "무너진 무대에서 다시 선을 긋는 K-pop 웹드라마",
    owner: "DDKK",
    audience: "YouTube 20-30대, 회당 10분, 총 3화",
    format: "실사급 미드폼 웹드라마",
    tone: "감성 아이돌 드라마 + 전체이용가 범죄스릴러",
    logline:
      "정상급 걸그룹 센터 서하린은 생방송 사고와 조작된 스캔들로 추락하지만, 어린 시절 무대 사고의 진실을 마주하며 자신의 목소리와 팀을 되찾는다.",
  },
  story: {
    premise:
      "서하린은 걸그룹 AURORA9의 얼굴이다. 완벽한 무대 뒤에는 초등학생 때 학교 강당에서 겪은 조명 사고의 기억이 남아 있다. 어느 날 생방송 컴백 무대에서 백트랙과 조명이 동시에 어긋나고, 하린은 립싱크 논란의 중심에 선다. 익명의 메시지는 그녀를 오래된 강당으로 이끈다. 하린은 과거의 기억이 죄책감으로 왜곡되어 있었음을 깨닫고, 조용히 팀원들과 증거를 모아 마지막 생방송에서 직접 노래한다.",
    safety:
      "모든 인물은 허구이며 실제 아이돌·기획사·사건과 닮지 않게 설계한다. 범죄 요소는 사이버 조작, 업무 방해, 문서 위조 수준으로 제한하고 폭력·선정·자해 묘사는 배제한다.",
    arc:
      "하린의 변화는 '완벽하게 보이는 사람'에서 '불완전함을 공개하고도 무대를 설 수 있는 사람'으로 이동한다. 부활은 복수가 아니라 팀워크, 증거, 생목소리, 무대 윤리로 완성된다.",
    franchise:
      "굿즈는 하린의 이어커프, 리셋 라인 팔찌, AURORA9 응원봉 미니어처, 빌런의 검은 큐시트 콘셉트 패키지로 확장한다. 버추얼 아이돌 활동은 하린의 디지털 페르소나 'RIN:0'을 별도 세계관의 연습생 AI로 설정한다.",
  },
  episodes: [
    {
      id: "EP01",
      title: "무음의 센터",
      summary:
        "컴백 생방송에서 하린의 마이크와 조명이 어긋난다. 세상은 그녀가 무대를 속였다고 믿고, 하린은 오래된 강당을 가리키는 익명 메시지를 받는다.",
      beats: [
        "무대 사고 직후 대기실의 정적",
        "SNS 여론과 팬덤의 균열",
        "연습실 CCTV의 사라진 47초",
        "어린 시절 강당 사진 속 같은 큐마크 발견",
      ],
    },
    {
      id: "EP02",
      title: "잠긴 큐시트",
      summary:
        "하린과 팀원 미주는 사라진 큐시트, 소품 창고의 흰 리본, 오래된 오르골을 단서로 추적한다. 하린은 기억 속 사고가 자신의 실수가 아니었음을 받아들이기 시작한다.",
      beats: [
        "연습실에서 다시 들리는 어린 시절 멜로디",
        "기획사 아카이브 룸 잠입 대신 정식 열람 요청",
        "스태프의 작은 거짓말과 선의",
        "하린의 첫 무반주 연습 장면",
      ],
    },
    {
      id: "EP03",
      title: "리셋 라인",
      summary:
        "마지막 생방송. 누군가 또다시 오디오 큐를 바꾸지만 하린은 무반주로 첫 소절을 시작한다. 팀은 라이브로 무대를 완성하고, 조작의 증거는 공개 검증으로 드러난다.",
      beats: [
        "생방송 30분 전 큐시트 변조 확인",
        "하린의 과거 강당 정면 응시",
        "팀원들의 무음 카운트와 군무",
        "팬들이 따라 부르는 마지막 후렴",
      ],
    },
  ],
};

const ASSETS = [
  {
    id: "CHR-HARIN",
    kind: "character",
    name: "서하린",
    lock: "24세, AURORA9 센터, 부드러운 눈매, 흑갈색 긴 생머리, 은색 이어커프",
    prompt:
      "realistic Korean fictional K-pop idol protagonist, expressive eyes, calm but wounded confidence, silver ear cuff, no resemblance to any real person, cinematic web drama still",
    negative: "real celebrity likeness, heavy makeup distortion, childlike body, violence, bruises",
  },
  {
    id: "CHR-MIJU",
    kind: "character",
    name: "윤미주",
    lock: "24세, 메인보컬, 짧은 단발, 녹색 헤어핀, 따뜻하고 단단한 인상",
    prompt:
      "fictional K-pop main vocalist, short bob haircut, green hair pin, loyal friend, realistic studio lighting",
    negative: "real person likeness, exaggerated facial features",
  },
  {
    id: "CHR-JAEKWON",
    kind: "character",
    name: "윤재권",
    lock: "38세, 전 무대 큐 매니저, 무채색 정장, 정돈된 말투, 차가운 시선",
    prompt:
      "fictional music show cue manager antagonist, gray suit, restrained thriller mood, clean corporate hallway",
    negative: "weapon, gore, real person likeness, horror monster",
  },
  {
    id: "CHR-SORA",
    kind: "character",
    name: "권소라",
    lock: "33세, 현장 PD, 베이지 셔츠, 태블릿, 차분한 판단력",
    prompt:
      "fictional Korean broadcast producer, beige shirt, tablet, composed expression, live control room",
    negative: "real person likeness, chaotic crowd",
  },
  {
    id: "LOC-STAGE",
    kind: "location",
    name: "음악방송 메인 스테이지",
    lock: "청록·실버 조명, 반사 바닥, AURORA9 원형 로고, 넓은 LED 월",
    prompt:
      "realistic K-pop live stage, teal and silver lighting, reflective floor, fictional AURORA9 circular logo, cinematic depth",
    negative: "copyrighted logos, real broadcaster logo, unsafe pyrotechnics",
  },
  {
    id: "LOC-PRACTICE",
    kind: "location",
    name: "기획사 지하 연습실",
    lock: "긴 거울, 목재 바닥, 흰 테이프 포지션 라인, 창 없는 방",
    prompt:
      "realistic idol practice room, long mirror, wood floor, white floor marks, evening fluorescent light",
    negative: "crowded room, messy text",
  },
  {
    id: "LOC-AUDITORIUM",
    kind: "location",
    name: "오래된 학교 강당",
    lock: "낮은 무대, 낡은 빨간 커튼, 먼지 낀 조명 레일, 빈 객석",
    prompt:
      "old school auditorium in Korea, low stage, faded red curtain, dusty light rail, empty seats, gentle thriller atmosphere",
    negative: "blood, broken body, horror gore",
  },
  {
    id: "LOC-CONTROL",
    kind: "location",
    name: "생방송 조정실",
    lock: "멀티 모니터, 큐시트 프린트, 조용한 긴장감, 파란색 상태 LED",
    prompt:
      "broadcast control room, multi monitors, printed cue sheets, blue status LEDs, realistic Korean web drama still",
    negative: "real network logos, illegible typography",
  },
  {
    id: "PROP-EARCUFF",
    kind: "prop",
    name: "하린의 은색 이어커프",
    lock: "작은 달 모양 조각, 클로즈업 반복 소품",
    prompt:
      "macro shot of silver moon-shaped ear cuff, premium idol merchandise mood, clean product lighting",
    negative: "brand logo, sharp weapon look",
  },
  {
    id: "PROP-CUESHEET",
    kind: "prop",
    name: "검은 큐시트",
    lock: "검은 클립보드, 흰색 테이프, 빨간 펜 수정 흔적",
    prompt:
      "black clipboard cue sheet, white tape marks, red pen edits, thriller clue prop, readable fictional Korean labels",
    negative: "real personal info, real broadcaster logo",
  },
  {
    id: "PROP-MUSICBOX",
    kind: "prop",
    name: "오르골",
    lock: "투명 덮개, 작은 별 장식, 어린 시절 기억의 트리거",
    prompt:
      "small transparent music box with tiny star decoration, soft nostalgic light, cinematic close-up",
    negative: "creepy doll, horror tone",
  },
  {
    id: "WARD-COMEBACK",
    kind: "wardrobe",
    name: "컴백 무대 의상",
    lock: "흰색 재킷, 청록 포인트, 무릎 아래 스커트, 은색 이어커프",
    prompt:
      "fictional K-pop comeback outfit, white jacket, teal accents, modest silhouette, premium stage styling",
    negative: "revealing outfit, real group costume copy",
  },
  {
    id: "MUSIC-THEME",
    kind: "audio",
    name: "리셋 라인 메인 테마",
    lock: "90 BPM, 피아노 아르페지오, 신스 베이스, 마지막 후렴에서 밝아짐",
    prompt:
      "K-pop web drama main theme, emotional piano arpeggio, restrained synth bass, hopeful final chorus, royalty-free",
    negative: "copy of existing song, explicit lyrics",
  },
  {
    id: "SFX-SILENCE",
    kind: "audio",
    name: "무대 무음 전환",
    lock: "관객 소리만 남고 백트랙이 끊기는 순간",
    prompt:
      "broadcast stage sound drop, crowd ambience remains, tense but family friendly",
    negative: "explosion, scream, violence",
  },
];

const SHOTS = [
  ["EP01_S01", "EP01", "생방송 오프닝", 35, "서하린, AURORA9", "LOC-STAGE", "와이드에서 하린 미디엄", "청록 조명 아래 첫 안무 포즈. 하린의 이어커프가 반짝인다.", "BGM: 밝은 컴백 트랙, 관객 함성", "중"],
  ["EP01_S02", "EP01", "오디오 드롭", 60, "서하린", "LOC-STAGE", "하린 클로즈업 고정", "백트랙이 사라지고 하린이 반 박자 늦게 호흡한다.", "SFX-SILENCE, 하린 숨소리", "상"],
  ["EP01_S03", "EP01", "대기실 정적", 45, "서하린, 윤미주", "LOC-PRACTICE", "거울 반사 투샷", "무대 후 연습실에서 아무도 먼저 말하지 못한다.", "대사: 미주가 낮게 괜찮냐고 묻는다", "하"],
  ["EP01_S04", "EP01", "SNS 파도", 40, "서하린", "밴 내부", "휴대폰 화면 오버숄더", "비난 댓글이 빠르게 올라가지만 실제 계정명은 보이지 않는다.", "알림음, 낮은 드론", "중"],
  ["EP01_S05", "EP01", "첫 익명 메시지", 50, "서하린", "밴 내부", "손 클로즈업 대신 화면 중심", "메시지: '그날도 큐는 바뀌었다.' 하린의 표정이 굳는다.", "SFX: 짧은 진동음", "중"],
  ["EP01_S06", "EP01", "어린 시절 플래시", 50, "어린 하린 실루엣", "LOC-AUDITORIUM", "흐릿한 와이드", "낡은 강당, 낮은 조명, 어린 하린은 객석을 바라본다.", "오르골 멜로디", "중"],
  ["EP01_S07", "EP01", "PD의 의심", 45, "권소라", "LOC-CONTROL", "모니터 행 패닝", "소라 PD가 사라진 47초 로그를 발견한다.", "키보드 소리", "하"],
  ["EP01_S08", "EP01", "재권의 등장", 55, "윤재권", "방송국 복도", "정면 롱렌즈", "재권이 검은 큐시트를 들고 지나간다. 표정은 읽히지 않는다.", "발걸음, 낮은 현악", "하"],
  ["EP01_S09", "EP01", "팀의 균열", 55, "서하린, 팀원들", "LOC-PRACTICE", "고정 와이드", "팀원들은 같은 라인에 서 있지만 하린만 한 발 뒤에 있다.", "대사: '다시 맞춰보자'", "중"],
  ["EP01_S10", "EP01", "사진 속 큐마크", 60, "서하린, 윤미주", "기획사 자료실", "사진 클로즈업", "어릴 적 강당 사진 속 흰 테이프 라인이 현재 무대와 같다.", "오르골 멜로디 변주", "중"],
  ["EP01_S11", "EP01", "강당 앞", 55, "서하린", "LOC-AUDITORIUM", "문틈에서 트래킹", "하린이 오래된 강당 문 앞에 선다. 손은 떨리지만 열쇠를 돌린다.", "숨소리, 문 여는 소리", "중"],
  ["EP01_S12", "EP01", "엔딩 힌트", 50, "서하린", "LOC-AUDITORIUM", "무대 바닥 로우앵글", "무대 바닥 밑에서 검은 큐시트 조각이 보인다.", "무음 후 짧은 피아노", "중"],
  ["EP02_S01", "EP02", "강당 조사", 45, "서하린, 윤미주", "LOC-AUDITORIUM", "손전등 대신 휴대폰 조명", "두 사람은 객석과 무대 라인을 천천히 비교한다.", "작은 발소리", "하"],
  ["EP02_S02", "EP02", "오르골 발견", 50, "서하린", "LOC-AUDITORIUM", "소품 클로즈업", "먼지 낀 오르골이 천천히 열린다.", "오르골 멜로디", "하"],
  ["EP02_S03", "EP02", "기억의 왜곡", 55, "서하린", "LOC-AUDITORIUM", "하린 얼굴 미디엄", "하린은 사고 장면을 떠올리지만 이번에는 큐를 바꾼 손을 본다.", "내레이션: '내가 늦은 게 아니었어'", "중"],
  ["EP02_S04", "EP02", "정식 열람 요청", 40, "권소라, 윤미주", "LOC-CONTROL", "책상 위 문서 투샷", "미주는 몰래가 아니라 정식 열람 신청서를 낸다.", "대사 중심", "하"],
  ["EP02_S05", "EP02", "사라진 로그", 55, "권소라", "LOC-CONTROL", "모니터 클로즈업", "47초 로그가 비어 있고 같은 시간 재권의 출입 기록이 뜬다.", "키보드, 낮은 비트", "중"],
  ["EP02_S06", "EP02", "재권의 친절", 45, "윤재권, 서하린", "방송국 복도", "역광 투샷", "재권은 하린에게 쉬라고 말하지만 시선은 큐시트에 머문다.", "대사: '무대는 기다려주지 않아'", "하"],
  ["EP02_S07", "EP02", "무반주 연습", 50, "서하린", "LOC-PRACTICE", "정면 고정", "하린이 거울 앞에서 첫 소절을 무반주로 부른다.", "하린 생목소리", "상"],
  ["EP02_S08", "EP02", "팀의 무음 카운트", 60, "AURORA9", "LOC-PRACTICE", "와이드 고정", "팀은 음악 없이 손목 신호만으로 군무를 맞춘다.", "발 스텝, 카운트 숨소리", "상"],
  ["EP02_S09", "EP02", "흰 리본 단서", 45, "윤미주", "소품 창고", "상자 위 로우앵글", "흰 리본은 어린 시절 사고 영상 속 표시와 같다.", "서스펜스 패드", "하"],
  ["EP02_S10", "EP02", "소라의 선택", 50, "권소라", "LOC-CONTROL", "태블릿 클로즈업", "소라는 내부 감사를 요청하며 증거 백업 버튼을 누른다.", "짧은 알림음", "하"],
  ["EP02_S11", "EP02", "하린의 인정", 55, "서하린, 윤미주", "연습실 복도", "나란히 걷는 투샷", "하린은 자신이 무대를 무서워했다는 사실을 처음 말한다.", "대사 중심", "하"],
  ["EP02_S12", "EP02", "다음 큐", 50, "윤재권", "LOC-CONTROL", "어깨 너머 화면", "재권이 다음 생방송 큐시트를 수정한다.", "마우스 클릭, 낮은 현악", "중"],
  ["EP03_S01", "EP03", "30분 전", 50, "AURORA9, 권소라", "대기실", "테이블 와이드", "소라가 큐시트 변조 가능성을 알리고 팀은 대안을 정한다.", "빠른 대사, 시계 소리", "중"],
  ["EP03_S02", "EP03", "과거와 마주서기", 45, "서하린", "LOC-AUDITORIUM", "정면 고정", "하린은 빈 강당 무대 중앙에 서서 객석을 본다.", "무반주 허밍", "하"],
  ["EP03_S03", "EP03", "이어커프 클로즈", 55, "서하린", "대기실", "귀 옆 클로즈업", "하린이 은색 이어커프를 고정한다. 손은 안정되어 있다.", "짧은 피아노", "하"],
  ["EP03_S04", "EP03", "생방송 입장", 45, "AURORA9", "LOC-STAGE", "백스테이지에서 와이드", "팀이 무대 뒤 어둠에서 빛으로 걸어간다.", "관객 함성", "중"],
  ["EP03_S05", "EP03", "두 번째 오디오 컷", 50, "서하린", "LOC-STAGE", "하린 미디엄", "음악이 또 끊기지만 하린은 멈추지 않는다.", "하린 무반주 첫 소절", "상"],
  ["EP03_S06", "EP03", "무음 군무", 55, "AURORA9", "LOC-STAGE", "고정 와이드", "팀은 발소리와 눈빛만으로 카운트를 맞춘다.", "스텝, 관객 숨죽임", "상"],
  ["EP03_S07", "EP03", "조정실 백업", 50, "권소라", "LOC-CONTROL", "모니터 행 빠른 컷", "소라가 백업 오디오를 켜고 변조 로그를 저장한다.", "키보드, 신호음", "중"],
  ["EP03_S08", "EP03", "재권의 균열", 45, "윤재권", "LOC-CONTROL", "얼굴 클로즈업", "재권은 화면 속 하린이 흔들리지 않자 처음으로 당황한다.", "무음에 가까운 드론", "하"],
  ["EP03_S09", "EP03", "팬들의 후렴", 60, "서하린, 관객", "LOC-STAGE", "하린에서 객석으로 천천히", "관객이 후렴을 따라 부르고 조명이 따뜻하게 바뀐다.", "합창, 메인 테마", "중"],
  ["EP03_S10", "EP03", "공개 검증", 50, "권소라, 윤재권", "LOC-CONTROL", "태블릿 화면 중심", "로그는 개인을 공격하지 않고 절차에 따라 감사팀으로 전송된다.", "대사: '공개는 절차대로'", "하"],
  ["EP03_S11", "EP03", "리셋 라인", 45, "서하린", "LOC-STAGE", "바닥 라인 로우앵글", "하린은 흰 포지션 라인을 밟고 미소 짓는다.", "피아노에서 신스 후렴", "하"],
  ["EP03_S12", "EP03", "새로운 페르소나", 50, "서하린", "촬영 스튜디오", "노트북과 하린 투샷", "하린은 버추얼 프로젝트 RIN:0의 첫 콘셉트 이미지를 본다.", "밝은 엔딩 테마", "중"],
];

const DEFAULT_STATE = () => ({
  view: "pipeline",
  tab: "story",
  project: {
    title: "DDKK AI Video Project",
    subtitle: "Google Drive 기반 원스톱 제작 파이프라인",
    owner: "DDKK",
    audience: "YouTube 20-30대",
    format: "실사급 미드폼 웹드라마",
    tone: "감성 드라마 + 안전한 스릴러",
  },
  settings: {
    driveFolderName: "DDKK",
    driveFolderId: "",
    generationMode: "dry-run",
    backendUrl: "",
    imageModel: "Nano Banana Pro / GPT Image 2",
    videoModel: "Seedance 2.0 / Kling 3.0 / Veo 3.1",
    ttsModel: "Typecast / ElevenLabs",
    budgetKrw: 1000000,
  },
  stages: Object.fromEntries(PIPELINE.map((stage) => [stage.id, "todo"])),
  artifacts: [],
  uploads: [],
  ledger: [],
  shotlist: [],
  assets: [],
  story: null,
  episodes: [],
  queue: [],
  updatedAt: new Date().toISOString(),
});

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE();
    return { ...DEFAULT_STATE(), ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE();
  }
}

function saveState() {
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function money(value) {
  return Number(value || 0).toLocaleString("ko-KR");
}

function statusLabel(status) {
  return {
    todo: "대기",
    ready: "준비됨",
    done: "완료",
    blocked: "확인필요",
  }[status] || status;
}

function seedFor(index) {
  return `DDKK-${String(240701 + index * 37).padStart(6, "0")}`;
}

function makeShotlist() {
  return SHOTS.map((shot, index) => ({
    shot_id: shot[0],
    episode: shot[1],
    scene: shot[2],
    seconds: shot[3],
    characters: shot[4],
    location: shot[5],
    camera: shot[6],
    visual_prompt: shot[7],
    audio: shot[8],
    difficulty: shot[9],
    seed: seedFor(index + 1),
    status: "prompt-ready",
  }));
}

function makeLedger(shotlist, assets) {
  const assetRows = assets.map((asset, index) => ({
    id: `LED-A${String(index + 1).padStart(3, "0")}`,
    stage: "03_storyboard",
    target: asset.id,
    model: asset.kind === "audio" ? state.settings.ttsModel : state.settings.imageModel,
    prompt: asset.prompt,
    seed: seedFor(100 + index),
    result_path: `/DDKK/리셋 라인/03_storyboard/${asset.id}.png`,
    cost_krw: asset.kind === "audio" ? 300 : 900,
    status: "planned",
    note: "레퍼런스 생성 준비",
  }));

  const shotRows = shotlist.map((shot, index) => ({
    id: `LED-V${String(index + 1).padStart(3, "0")}`,
    stage: "04_generation",
    target: shot.shot_id,
    model: state.settings.videoModel,
    prompt: `${shot.visual_prompt} Characters: ${shot.characters}. Location reference: ${shot.location}. Keep fictional identities consistent.`,
    seed: shot.seed,
    result_path: `/DDKK/리셋 라인/04_assets/video/${shot.shot_id}_v1.mp4`,
    cost_krw: shot.difficulty === "상" ? 18000 : shot.difficulty === "중" ? 12000 : 7000,
    status: "queued",
    note: "dry-run 큐. 실제 생성은 backend/API 연결 후 실행",
  }));

  return [...assetRows, ...shotRows];
}

function loadTestPackage() {
  const shotlist = makeShotlist();
  state.project = { ...TEST_PROJECT.project };
  state.story = { ...TEST_PROJECT.story };
  state.episodes = TEST_PROJECT.episodes.map((episode) => ({ ...episode }));
  state.assets = ASSETS.map((asset) => ({ ...asset }));
  state.shotlist = shotlist;
  state.ledger = makeLedger(shotlist, state.assets);
  state.queue = state.ledger
    .filter((row) => row.stage === "04_generation")
    .slice(0, 12)
    .map((row) => ({
      id: row.id,
      target: row.target,
      kind: "video",
      model: row.model,
      prompt: row.prompt,
      status: "queued",
      result_path: row.result_path,
    }));
  state.artifacts = [
    artifact("01_script", "series_bible.md", "3화 시리즈 바이블과 전체 로그라인"),
    artifact("02_shotlist", "shotlist.csv", "회당 10분 기준 36개 시퀀스 샷 리스트"),
    artifact("03_storyboard", "asset_manifest.csv", "캐릭터·장소·소품·음악 기준 에셋"),
    artifact("04_generation", "generation_queue.json", "영상 생성 dry-run 큐와 시드"),
    artifact("05_audio", "dialogue_tts_plan.csv", "화자·감정·타이밍 중심 TTS 계획"),
    artifact("09_publish", "youtube_seo_pack.md", "제목 후보, 설명, 챕터, AI 표시 문구"),
    artifact("10_improve", "monthly_efficiency_template.md", "비용·시간·재생성률 리포트 틀"),
  ];
  setStage("script", "done");
  setStage("shotlist", "done");
  setStage("storyboard", "ready");
  setStage("generation", "ready");
  setStage("audio", "ready");
  setStage("drive", state.settings.driveFolderId ? "ready" : "todo");
  setStage("edit", "ready");
  setStage("review", "ready");
  setStage("publish", "ready");
  setStage("improve", "ready");
  saveState();
  render();
  toast("테스트 시리즈 패키지를 불러왔습니다.");
}

function artifact(stage, name, description) {
  return {
    id: `${stage}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`,
    stage,
    name,
    description,
    created_at: new Date().toISOString(),
    source: "auto",
  };
}

function setStage(id, status) {
  state.stages[id] = status;
}

function buildStageArtifact(stageId) {
  const stage = PIPELINE.find((item) => item.id === stageId);
  if (!stage) return;
  if (!state.story) loadTestPackage();
  const fileName = {
    script: "script_adaptation_v1.md",
    shotlist: "shotlist.csv",
    storyboard: "storyboard_prompt_pack.csv",
    generation: "generation_queue.json",
    audio: "tts_bgm_plan.csv",
    drive: "drive_sync_manifest.json",
    edit: "edit_decision_list.csv",
    review: "review_backtrace_matrix.csv",
    publish: "youtube_seo_pack.md",
    improve: "pipeline_efficiency_report.md",
  }[stageId];
  state.artifacts.unshift(artifact(stageId, fileName, `${stage.name} 산출물 자동 준비`));
  if (stageId === "generation" && state.queue.length === 0) {
    state.queue = state.ledger
      .filter((row) => row.stage === "04_generation")
      .slice(0, 12)
      .map((row) => ({
        id: row.id,
        target: row.target,
        kind: "video",
        model: row.model,
        prompt: row.prompt,
        status: "queued",
        result_path: row.result_path,
      }));
  }
  setStage(stageId, "ready");
  saveState();
  render();
  toast(`${stage.name} 산출물을 준비했습니다.`);
}

function markDone(stageId) {
  setStage(stageId, "done");
  saveState();
  render();
  toast("단계를 완료로 표시했습니다.");
}

function render() {
  const root = document.getElementById("root");
  root.innerHTML = `
    <div class="app-shell">
      ${renderRail()}
      <main class="main">
        ${renderTopbar()}
        ${renderView()}
      </main>
    </div>
    <input class="hidden-input" id="import-json" type="file" accept="application/json,.json" />
    <input class="hidden-input" id="upload-file" type="file" multiple />
  `;
  if (window.lucide) window.lucide.createIcons();
}

function renderRail() {
  const items = [
    ["pipeline", "layout-dashboard", "파이프라인"],
    ["workbench", "table-properties", "워크벤치"],
    ["test", "clapperboard", "테스트 시리즈"],
    ["exports", "folder-sync", "Drive / 내보내기"],
  ];
  return `
    <aside class="side-rail">
      <div class="brand">
        <div class="brand-mark">D</div>
        <div>
          <h1 class="brand-title">DDKK AI Video Studio</h1>
          <p class="brand-sub">one-stop production ledger</p>
        </div>
      </div>
      <section class="rail-section">
        <p class="rail-label">Views</p>
        ${items
          .map(
            ([id, icon, label]) => `
              <button class="rail-button ${state.view === id ? "active" : ""}" data-action="set-view" data-view="${id}">
                <i data-lucide="${icon}"></i><span>${label}</span>
              </button>
            `,
          )
          .join("")}
      </section>
      <section class="rail-section">
        <p class="rail-label">Quick</p>
        <button class="rail-button" data-action="load-test"><i data-lucide="sparkles"></i><span>테스트 패키지</span></button>
        <button class="rail-button" data-action="export-json"><i data-lucide="download"></i><span>프로젝트 JSON</span></button>
        <button class="rail-button" data-action="import-json-click"><i data-lucide="upload"></i><span>이어받기 불러오기</span></button>
      </section>
    </aside>
  `;
}

function renderTopbar() {
  return `
    <header class="topbar">
      <div>
        <p class="eyebrow">${escapeHtml(state.project.owner)} Production</p>
        <h2 class="page-title">${escapeHtml(state.project.title)}</h2>
        <p class="page-copy">${escapeHtml(state.project.subtitle || state.project.logline || "AI 영상 제작 전 과정을 한 곳에서 운영합니다.")}</p>
      </div>
      <div class="top-actions">
        <button class="button secondary" data-action="generate-all"><i data-lucide="wand-sparkles"></i>자동 준비</button>
        <button class="button primary" data-action="export-json"><i data-lucide="download"></i>Drive 패키지</button>
      </div>
    </header>
  `;
}

function renderView() {
  if (state.view === "workbench") return renderWorkbench();
  if (state.view === "test") return renderTestSeries();
  if (state.view === "exports") return renderExports();
  return renderPipeline();
}

function renderPipeline() {
  return `
    <div class="dashboard-grid">
      <section>
        ${renderMetrics()}
        <div class="band">
          <div class="section-head">
            <div>
              <h3 class="section-title">10단계 제작 파이프라인</h3>
              <p class="section-note">각 단계는 자동 준비, 수동 파일 업로드, 완료 표시를 모두 지원합니다.</p>
            </div>
            <span class="chip">${PIPELINE.length} stages</span>
          </div>
          <div class="stage-list">
            ${PIPELINE.map(renderStageCard).join("")}
          </div>
        </div>
      </section>
      <aside>
        ${renderDrivePanel()}
        ${renderUploadPanel()}
        ${renderSafetyPanel()}
      </aside>
    </div>
  `;
}

function renderMetrics() {
  const done = Object.values(state.stages).filter((value) => value === "done").length;
  const ready = Object.values(state.stages).filter((value) => value === "ready").length;
  const totalSeconds = state.shotlist.reduce((sum, row) => sum + Number(row.seconds || 0), 0);
  const cost = state.ledger.reduce((sum, row) => sum + Number(row.cost_krw || 0), 0);
  const progress = Math.round(((done + ready * 0.55) / PIPELINE.length) * 100);
  return `
    <div class="band">
      <div class="metric-grid">
        <div class="metric">
          <p class="metric-label">진행률</p>
          <p class="metric-value">${progress}%</p>
          <div class="progress-track"><div class="progress-bar" style="width:${progress}%"></div></div>
        </div>
        <div class="metric">
          <p class="metric-label">완료 / 준비</p>
          <p class="metric-value">${done} / ${ready}</p>
          <p class="metric-caption">완료와 API-ready 단계</p>
        </div>
        <div class="metric">
          <p class="metric-label">샷 총량</p>
          <p class="metric-value">${state.shotlist.length}</p>
          <p class="metric-caption">${Math.round(totalSeconds / 60)}분 분량</p>
        </div>
        <div class="metric">
          <p class="metric-label">예상 생성비</p>
          <p class="metric-value">${money(cost)}원</p>
          <p class="metric-caption">원장 dry-run 합계</p>
        </div>
      </div>
    </div>
  `;
}

function renderStageCard(stage) {
  const status = state.stages[stage.id] || "todo";
  return `
    <article class="stage-card">
      <div class="stage-number">${stage.number}</div>
      <div>
        <h4 class="stage-title">${stage.name}</h4>
        <p class="stage-meta">${stage.output}<br />자동화: ${stage.automation}</p>
      </div>
      <div class="stage-actions">
        <span class="status-chip ${status}">${statusLabel(status)}</span>
        <button class="icon-button" title="산출물 자동 준비" data-action="generate-stage" data-stage="${stage.id}"><i data-lucide="wand"></i></button>
        <button class="icon-button" title="중간 산출물 업로드" data-action="upload-stage" data-stage="${stage.id}"><i data-lucide="file-up"></i></button>
        <button class="icon-button" title="완료 표시" data-action="mark-done" data-stage="${stage.id}"><i data-lucide="check"></i></button>
      </div>
    </article>
  `;
}

function renderDrivePanel() {
  return `
    <section class="panel">
      <div class="section-head">
        <div>
          <h3 class="section-title">Google Drive 저장소</h3>
          <p class="section-note">DDKK 폴더에 JSON/CSV/에셋을 저장하면 다른 PC에서 이어받을 수 있습니다.</p>
        </div>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>Drive 폴더명</label>
          <input data-setting="driveFolderName" value="${escapeHtml(state.settings.driveFolderName)}" />
        </div>
        <div class="field">
          <label>Drive 폴더 ID</label>
          <input data-setting="driveFolderId" value="${escapeHtml(state.settings.driveFolderId)}" placeholder="connector가 만든 ID 또는 폴더 URL" />
        </div>
      </div>
      <p class="section-note">앱은 키를 저장하지 않습니다. 현재 모드는 ${escapeHtml(state.settings.generationMode)}입니다.</p>
    </section>
  `;
}

function renderUploadPanel() {
  const recent = state.uploads.slice(0, 4);
  return `
    <section class="panel" style="margin-top:16px">
      <h3 class="section-title">수동 개입 업로드</h3>
      <div class="dropzone">
        <div>
          <strong>중간 파일을 여기에 등록</strong>
          <p>포털에서 받은 이미지, 영상, 음성, 편집본을 단계에 연결합니다.</p>
          <button class="button secondary" data-action="upload-stage" data-stage="generation"><i data-lucide="file-up"></i>파일 선택</button>
        </div>
      </div>
      ${
        recent.length
          ? `<div style="margin-top:10px">${recent
              .map(
                (file) => `
                <div class="queue-row">
                  <div>
                    <p class="queue-title">${escapeHtml(file.name)}</p>
                    <p class="queue-copy">${escapeHtml(file.stage)} · ${money(Math.round(file.size / 1024))} KB</p>
                  </div>
                  <span class="chip">manual</span>
                </div>`,
              )
              .join("")}</div>`
          : ""
      }
    </section>
  `;
}

function renderSafetyPanel() {
  return `
    <section class="panel" style="margin-top:16px">
      <h3 class="section-title">자동화 금지 구간</h3>
      <ul class="compact-list">
        <li>결제, API 키 발급, OAuth 동의는 사람이 직접 처리</li>
        <li>최종 YouTube 공개와 AI 사용 토글은 사람이 직접 클릭</li>
        <li>공개 답글은 초안만 생성하고 최종 게시는 승인 후 진행</li>
      </ul>
    </section>
  `;
}

function renderWorkbench() {
  const tabs = [
    ["story", "시나리오"],
    ["shots", "샷 리스트"],
    ["assets", "에셋"],
    ["ledger", "원장"],
    ["queue", "생성 큐"],
  ];
  return `
    <section class="band workspace">
      <div class="tabs">
        ${tabs
          .map(
            ([id, label]) => `<button class="tab ${state.tab === id ? "active" : ""}" data-action="set-tab" data-tab="${id}">${label}</button>`,
          )
          .join("")}
      </div>
      ${renderTab()}
    </section>
  `;
}

function renderTab() {
  if (state.tab === "shots") return renderShotTable();
  if (state.tab === "assets") return renderAssets();
  if (state.tab === "ledger") return renderLedger();
  if (state.tab === "queue") return renderQueue();
  return renderStory();
}

function renderStory() {
  if (!state.story) {
    return `<div class="empty">테스트 패키지를 불러오거나 자동 준비를 실행하세요.</div>`;
  }
  return `
    <div class="two-col">
      <div>
        <div class="story-block">
          <h4>로그라인</h4>
          <p>${escapeHtml(state.project.logline)}</p>
        </div>
        <div class="story-block">
          <h4>프리미스</h4>
          <p>${escapeHtml(state.story.premise)}</p>
        </div>
        <div class="story-block">
          <h4>주인공 아크</h4>
          <p>${escapeHtml(state.story.arc)}</p>
        </div>
      </div>
      <div>
        <div class="story-block">
          <h4>수위·정책 가드레일</h4>
          <p>${escapeHtml(state.story.safety)}</p>
        </div>
        <div class="story-block">
          <h4>장기 IP 플랜</h4>
          <p>${escapeHtml(state.story.franchise)}</p>
        </div>
      </div>
    </div>
  `;
}

function renderShotTable() {
  if (!state.shotlist.length) return `<div class="empty">샷 리스트가 없습니다.</div>`;
  const rows = state.shotlist
    .slice(0, 80)
    .map(
      (row) => `
        <tr>
          <td>${escapeHtml(row.shot_id)}</td>
          <td>${escapeHtml(row.episode)}</td>
          <td>${escapeHtml(row.scene)}</td>
          <td>${escapeHtml(row.seconds)}s</td>
          <td>${escapeHtml(row.characters)}</td>
          <td>${escapeHtml(row.location)}</td>
          <td>${escapeHtml(row.visual_prompt)}</td>
          <td><span class="status-chip ${row.difficulty === "상" ? "blocked" : row.difficulty === "중" ? "ready" : "done"}">${escapeHtml(row.difficulty)}</span></td>
        </tr>`,
    )
    .join("");
  return `
    <div class="section-head">
      <div>
        <h3 class="section-title">샷 리스트</h3>
        <p class="section-note">3화 합계 ${Math.round(state.shotlist.reduce((sum, row) => sum + Number(row.seconds || 0), 0) / 60)}분, 시퀀스 단위입니다.</p>
      </div>
      <button class="button secondary" data-action="export-shotlist"><i data-lucide="download"></i>CSV</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>ID</th><th>화</th><th>장면</th><th>길이</th><th>인물</th><th>장소</th><th>비주얼 지시</th><th>난이도</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderAssets() {
  if (!state.assets.length) return `<div class="empty">에셋이 없습니다.</div>`;
  return `
    <div class="section-head">
      <div>
        <h3 class="section-title">에셋 매니페스트</h3>
        <p class="section-note">인물 일관성을 위해 lock 문구, 프롬프트, 네거티브를 함께 유지합니다.</p>
      </div>
      <button class="button secondary" data-action="export-assets"><i data-lucide="download"></i>CSV</button>
    </div>
    <div class="asset-grid">
      ${state.assets
        .map(
          (asset) => `
          <article class="asset-card">
            <h4>${escapeHtml(asset.name)} <span class="chip">${escapeHtml(asset.kind)}</span></h4>
            <p><strong>Lock:</strong> ${escapeHtml(asset.lock)}</p>
            <p><strong>Prompt:</strong> ${escapeHtml(asset.prompt)}</p>
          </article>`,
        )
        .join("")}
    </div>
  `;
}

function renderLedger() {
  if (!state.ledger.length) return `<div class="empty">원장이 없습니다.</div>`;
  const rows = state.ledger
    .slice(0, 90)
    .map(
      (row) => `
        <tr>
          <td>${escapeHtml(row.id)}</td>
          <td>${escapeHtml(row.stage)}</td>
          <td>${escapeHtml(row.target)}</td>
          <td>${escapeHtml(row.model)}</td>
          <td>${escapeHtml(row.seed)}</td>
          <td>${money(row.cost_krw)}원</td>
          <td>${escapeHtml(row.status)}</td>
          <td>${escapeHtml(row.result_path)}</td>
        </tr>`,
    )
    .join("");
  return `
    <div class="section-head">
      <div>
        <h3 class="section-title">제작 원장</h3>
        <p class="section-note">프롬프트·시드·모델·비용·결과 경로를 한 줄씩 남깁니다.</p>
      </div>
      <button class="button secondary" data-action="export-ledger"><i data-lucide="download"></i>CSV</button>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>ID</th><th>단계</th><th>대상</th><th>모델</th><th>시드</th><th>비용</th><th>상태</th><th>결과 경로</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderQueue() {
  if (!state.queue.length) return `<div class="empty">생성 큐가 없습니다.</div>`;
  return `
    <div class="section-head">
      <div>
        <h3 class="section-title">생성 큐</h3>
        <p class="section-note">지금은 dry-run입니다. 백엔드 URL을 연결하면 같은 큐를 API로 보낼 수 있습니다.</p>
      </div>
      <button class="button secondary" data-action="simulate-queue"><i data-lucide="play"></i>dry-run 실행</button>
    </div>
    ${state.queue
      .map(
        (job) => `
        <div class="queue-row">
          <div>
            <p class="queue-title">${escapeHtml(job.target)} · ${escapeHtml(job.model)}</p>
            <p class="queue-copy">${escapeHtml(job.prompt)}</p>
          </div>
          <span class="status-chip ${job.status === "complete" ? "done" : "ready"}">${escapeHtml(job.status)}</span>
        </div>`,
      )
      .join("")}
  `;
}

function renderTestSeries() {
  if (!state.story) {
    return `
      <section class="band">
        <div class="empty">
          <div>
            <p>테스트 시리즈 패키지가 아직 로드되지 않았습니다.</p>
            <button class="button primary" data-action="load-test"><i data-lucide="sparkles"></i>리셋 라인 불러오기</button>
          </div>
        </div>
      </section>
    `;
  }
  return `
    <section class="band">
      <div class="section-head">
        <div>
          <h3 class="section-title">${escapeHtml(state.project.title)} 시리즈 설계</h3>
          <p class="section-note">${escapeHtml(state.project.audience)} · ${escapeHtml(state.project.format)}</p>
        </div>
        <button class="button secondary" data-action="export-json"><i data-lucide="download"></i>패키지 저장</button>
      </div>
      <div class="two-col">
        <div>
          ${state.episodes
            .map(
              (episode) => `
                <article class="story-block">
                  <h4>${escapeHtml(episode.id)} · ${escapeHtml(episode.title)}</h4>
                  <p>${escapeHtml(episode.summary)}</p>
                  <ul class="compact-list">${episode.beats.map((beat) => `<li>${escapeHtml(beat)}</li>`).join("")}</ul>
                </article>`,
            )
            .join("")}
        </div>
        <div>
          <article class="story-block">
            <h4>톤앤매너</h4>
            <p>라이브 보컬, 무음 군무, 대기실 침묵, 팬덤과 SNS 압박을 중심으로 K-pop 웹드라마의 감정선을 유지합니다. 스릴러는 증거와 큐시트 조작의 긴장으로만 처리합니다.</p>
          </article>
          <article class="story-block">
            <h4>비주얼 일관성 룰</h4>
            <ul class="compact-list">
              <li>모든 인물은 허구이며 실제 인물 닮은꼴을 네거티브에 명시</li>
              <li>서하린은 은색 달 이어커프, 흑갈색 생머리, 흰색·청록 무대 의상 고정</li>
              <li>음악방송 스테이지는 청록·실버, 강당은 낡은 빨간 커튼으로 반복</li>
              <li>시작 프레임 이미지를 영상 생성의 레퍼런스로 재사용</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  `;
}

function renderExports() {
  return `
    <section class="band">
      <div class="section-head">
        <div>
          <h3 class="section-title">Drive 이어받기 패키지</h3>
          <p class="section-note">아래 파일들을 DDKK 폴더에 저장하면 다른 PC에서 이 앱을 열고 JSON을 다시 불러올 수 있습니다.</p>
        </div>
      </div>
      <div class="two-col">
        <div class="panel">
          <h3 class="section-title">내보내기</h3>
          <p class="section-note">프로젝트 상태와 제작 표를 다운로드합니다.</p>
          <div class="top-actions" style="justify-content:flex-start;margin-top:12px">
            <button class="button primary" data-action="export-json"><i data-lucide="download"></i>project-state.json</button>
            <button class="button secondary" data-action="export-ledger"><i data-lucide="table"></i>ledger.csv</button>
            <button class="button secondary" data-action="export-shotlist"><i data-lucide="table"></i>shotlist.csv</button>
            <button class="button secondary" data-action="export-assets"><i data-lucide="table"></i>assets.csv</button>
          </div>
        </div>
        <div class="panel">
          <h3 class="section-title">이어받기</h3>
          <p class="section-note">다른 PC에서는 GitHub Pages 앱을 열고 Drive의 project-state.json을 불러오면 됩니다.</p>
          <div class="top-actions" style="justify-content:flex-start;margin-top:12px">
            <button class="button secondary" data-action="import-json-click"><i data-lucide="upload"></i>JSON 불러오기</button>
            <button class="button secondary" data-action="copy-backend-spec"><i data-lucide="copy"></i>백엔드 API 스펙 복사</button>
          </div>
        </div>
      </div>
    </section>
    <section class="band">
      <h3 class="section-title">온라인 앱 구성 메모</h3>
      <ul class="compact-list">
        <li>GitHub Pages: 이 정적 앱을 그대로 호스팅합니다.</li>
        <li>Google Drive DDKK: project-state.json, ledger.csv, shotlist.csv, 에셋 원본을 저장합니다.</li>
        <li>자동 생성 API: 실제 키는 정적 앱에 넣지 않고 별도 백엔드 또는 provider 콘솔 환경변수로 관리합니다.</li>
        <li>수동 개입: 포털에서 받은 파일은 이 UI에 등록하고 Drive 경로를 원장에 남깁니다.</li>
      </ul>
    </section>
  `;
}

function toCsv(rows, columns) {
  const escapeCell = (value) => {
    const text = String(value ?? "");
    if (/[",\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
    return text;
  };
  return [columns.join(","), ...rows.map((row) => columns.map((col) => escapeCell(row[col])).join(","))].join("\r\n");
}

function downloadText(name, text, type = "text/plain;charset=utf-8") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function exportJson() {
  const payload = {
    schema: "ddkk-ai-video-studio/v1",
    exported_at: new Date().toISOString(),
    state,
  };
  downloadText("ddkk-project-state.json", JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
}

function exportLedger() {
  const columns = ["id", "stage", "target", "model", "prompt", "seed", "result_path", "cost_krw", "status", "note"];
  downloadText("ledger.csv", toCsv(state.ledger, columns), "text/csv;charset=utf-8");
}

function exportShotlist() {
  const columns = ["shot_id", "episode", "scene", "seconds", "characters", "location", "camera", "visual_prompt", "audio", "difficulty", "seed", "status"];
  downloadText("shotlist.csv", toCsv(state.shotlist, columns), "text/csv;charset=utf-8");
}

function exportAssets() {
  const columns = ["id", "kind", "name", "lock", "prompt", "negative"];
  downloadText("assets.csv", toCsv(state.assets, columns), "text/csv;charset=utf-8");
}

function copyBackendSpec() {
  const spec = {
    endpoint: "/api/generate",
    method: "POST",
    body: {
      job_id: "LED-V001",
      kind: "video | image | tts | music",
      provider: "fal | openai | google | runway | kling | typecast",
      model: "provider model name",
      prompt: "prompt text",
      references: ["drive://DDKK/.../reference.png"],
      seed: "DDKK-244438",
      output_path: "drive://DDKK/project/04_assets/video/EP01_S01_v1.mp4",
    },
    response: {
      status: "complete",
      result_url: "https://...",
      cost_krw: 12000,
      provider_job_id: "opaque id",
    },
  };
  navigator.clipboard?.writeText(JSON.stringify(spec, null, 2));
  toast("백엔드 API 스펙을 클립보드에 복사했습니다.");
}

function simulateQueue() {
  state.queue = state.queue.map((job, index) => ({
    ...job,
    status: index < 4 ? "complete" : job.status,
  }));
  state.ledger = state.ledger.map((row) =>
    state.queue.some((job) => job.id === row.id && job.status === "complete")
      ? { ...row, status: "complete", note: "dry-run complete. 실제 미디어 파일은 수동 업로드 또는 API 결과로 대체" }
      : row,
  );
  saveState();
  render();
  toast("생성 큐 dry-run을 실행했습니다.");
}

function handleUpload(files, stageId) {
  const newFiles = [...files].map((file) => ({
    id: `UP-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    name: file.name,
    type: file.type || "unknown",
    size: file.size,
    stage: stageId || "manual",
    added_at: new Date().toISOString(),
  }));
  state.uploads.unshift(...newFiles);
  state.artifacts.unshift(
    ...newFiles.map((file) => artifact(file.stage, file.name, `수동 업로드 등록: ${file.type}`)),
  );
  if (stageId) setStage(stageId, "ready");
  saveState();
  render();
  toast(`${newFiles.length}개 파일을 등록했습니다.`);
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = parsed.state || parsed;
      saveState();
      render();
      toast("프로젝트 상태를 불러왔습니다.");
    } catch {
      toast("JSON을 읽지 못했습니다.");
    }
  };
  reader.readAsText(file);
}

function generateAll() {
  if (!state.story) loadTestPackage();
  PIPELINE.forEach((stage) => {
    if (state.stages[stage.id] === "todo") setStage(stage.id, "ready");
  });
  saveState();
  render();
  toast("전체 파이프라인 산출물을 자동 준비했습니다.");
}

function toast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = message;
  document.body.appendChild(node);
  setTimeout(() => node.remove(), 3200);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "set-view") state.view = button.dataset.view;
  if (action === "set-tab") state.tab = button.dataset.tab;
  if (action === "load-test") return loadTestPackage();
  if (action === "generate-all") return generateAll();
  if (action === "generate-stage") return buildStageArtifact(button.dataset.stage);
  if (action === "mark-done") return markDone(button.dataset.stage);
  if (action === "upload-stage") {
    const input = document.getElementById("upload-file");
    input.dataset.stage = button.dataset.stage;
    input.click();
    return;
  }
  if (action === "export-json") return exportJson();
  if (action === "export-ledger") return exportLedger();
  if (action === "export-shotlist") return exportShotlist();
  if (action === "export-assets") return exportAssets();
  if (action === "import-json-click") return document.getElementById("import-json").click();
  if (action === "copy-backend-spec") return copyBackendSpec();
  if (action === "simulate-queue") return simulateQueue();
  saveState();
  render();
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (target.matches("[data-setting]")) {
    state.settings[target.dataset.setting] = target.value;
    if (target.dataset.setting === "driveFolderId" && target.value.trim()) setStage("drive", "ready");
    saveState();
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.id === "upload-file" && target.files.length) {
    handleUpload(target.files, target.dataset.stage);
    target.value = "";
  }
  if (target.id === "import-json" && target.files.length) {
    importJson(target.files[0]);
    target.value = "";
  }
});

render();
