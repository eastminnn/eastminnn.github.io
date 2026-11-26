import type { IconName } from "@/components/icons";

export type Link = { label: string; href: string };

export type Experience = {
  period: string;
  role: string;
  company: string;
  logo?: string;
  href?: string;
  description: string;
  links?: Link[];
};

export type Figure = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type DataTable = {
  columns: string[];
  rows: string[][];
  note?: string;
};

export type Troubleshooting = {
  title: string;
  problem: string;
  cause: string;
  solution: string;
  result: string;
  metric?: { label: string; before: string; after: string };
  table?: DataTable;
  figure?: Figure;
};

export type Capacity = {
  title?: string;
  link?: Link;
  figures?: Figure[];
  items: { label: string; value: string; note?: string }[];
  footnote?: string;
};

export type Flow = {
  title: string;
  steps: string[];
  reasons: { title: string; description: string }[];
};

export type Area = {
  title: string;
  design?: string;
  // 검토한 대안과 고른 이유
  decisions?: { choice: string; reason: string }[];
  figures?: Figure[];
  capacity?: Capacity;
  troubleshooting?: Troubleshooting[];
  // 카드로 쓸 만큼 크지 않은 개선
  notes?: { title: string; description: string }[];
};

export type ProjectDetail = {
  summary: string;
  role: string;
  period?: string;
  overview: string;
  highlights?: { label: string; value: string }[];
  figure?: Figure;
  tasks?: string[];
  capacity?: Capacity;
  flow?: Flow;
  areas?: Area[];
  designPoints?: { title: string; description: string }[];
  troubleshooting: Troubleshooting[];
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  links?: Link[];
  image?: string;
  badge?: string;
  live?: boolean;
  detail?: ProjectDetail;
};

export type Education = {
  period: string;
  school: string;
  logo?: string;
  major: string;
  note?: string;
};

export type Certification = {
  date: string;
  name: string;
  issuer?: string;
};

export type Award = {
  date: string;
  title: string;
  issuer: string;
  logo?: string;
  prize: string;
  description?: string;
};

export type OpenSource = {
  date: string;
  owner: string;
  repo: string;
  stars: string;
  pr: number;
  prTitle: string;
  href: string;
  diff: { additions: number; deletions: number };
  description: string;
  metrics: { label: string; before: string; after: string }[];
  post?: Link;
  tags: string[];
};

export type Writing = {
  year: string;
  title: string;
  href: string;
};

export const profile = {
  name: "Kim Dong Min",
  role: "Backend Engineer · AX",
  tagline: "*실제 사람들*이 쓰는 서버를 만들고, 그 위에 {AI}를 얹습니다.",
  email: "oh1334000@gmail.com",
  github: "eastminnn",
  resume: undefined as string | undefined,
  socials: [
    { label: "GitHub", href: "https://github.com/eastminnn", icon: "github" },
    { label: "velog", href: "https://velog.io/@eastminn/posts", icon: "velog" },
    { label: "Email", href: "mailto:oh1334000@gmail.com", icon: "mail" },
  ] satisfies (Link & { icon: IconName })[],
};

export const about: string[] = [
  "만들고 끝내지 않고, *직접 운영*하는 개발자입니다.\n설계부터 배포, 모니터링까지 서비스의 뒤편을 책임집니다.\n공개한 뒤에도 지표와 로그를 보며 문제를 먼저 찾아 고치는 일을 중요하게 생각합니다.",
  "처음 다루는 기술도 실제 서비스에 붙여 보며 익힙니다.\n최근에는 반복 업무의 병목을 *AI Agent*로 푸는 일에 관심이 많습니다.\n데모에서 끝나지 않고, 실제 업무에 믿고 맡길 수 있게 만드는 것이 목표입니다.",
];

export const experience: Experience[] = [
  {
    period: "2026.09 — 현재",
    role: "AI Development Team 인턴",
    company: "솔팩",
    logo: "/logos/solfac.png",
    href: "http://solfac.co.kr/",
    description:
      "재활 운동 웹앱 시제품의 백엔드를 맡았습니다.\nERD와 API를 설계하고, 운동 기록과 통계 기능을 만들었습니다.\n기관마다 볼 수 있는 데이터를 나눠 권한을 관리했습니다.",
  },
  {
    period: "2026.01 — 2026.12",
    role: "백엔드 운영진",
    company: "멋쟁이사자처럼 영남대학교",
    href: "https://www.instagram.com/likelion_yu/",
    logo: "/logos/likelion.png",
    description:
      "직접 만든 강의자료로 백엔드 멘티 8명을 가르쳤습니다.\nSwagger, EC2 배포, CI/CD를 다루고 과제마다 코드 리뷰를 했습니다.\n해커톤에서는 4팀 중 한 팀을 맡아 개발 피드백을 줬습니다.",
    links: [
      { label: "강의자료 · Swagger", href: "/lectures/swagger.pdf" },
      { label: "EC2", href: "/lectures/ec2.pdf" },
      { label: "CI/CD", href: "/lectures/cicd.pdf" },
    ],
  },
  {
    period: "2026.01",
    role: "서비스개발사업본부 인턴",
    company: "테이큰소프트",
    logo: "/logos/takensoft.png",
    href: "http://www.takensoft.co.kr/",
    description:
      "USDT 결제·송금 서비스의 백엔드 설계를 맡았습니다.\nTRON 지갑 연결 시 서명을 검증해 실제 소유자만 연결했습니다.\n관리자 질문에 DB를 조회해 답하는 AI 챗봇을 만들었습니다.",
  },
  {
    period: "2025.03 — 2025.12",
    role: "백엔드 멘티",
    company: "멋쟁이사자처럼 영남대학교",
    href: "https://www.instagram.com/likelion_yu/",
    logo: "/logos/likelion.png",
    description:
      "Spring Boot와 JPA 세션, 과제로 백엔드 기초를 다졌습니다.\n연합 해커톤에서는 공모전 플랫폼 Bridgee의 백엔드를 맡았습니다.\nERD 설계부터 마감 스케줄러, 배포까지 만들고 2차 심사에 올랐습니다.",
    links: [
      {
        label: "Bridgee GitHub",
        href: "https://github.com/Likelion-YeungNam-Univ/CoCoNut-was",
      },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "bingang",
    title: "빈강",
    description:
      "영남대 빈 강의실을 알려주는 서비스를 혼자 만들어 운영하고 있습니다.\n예상 트래픽으로 부하 테스트를 하고, 출시 후 실제 트래픽과 비교했습니다.\n서버에 문제가 생기면 Discord 알림을 받아 바로 대응합니다.",
    tags: [
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "Oracle Cloud",
      "Grafana",
      "k6",
    ],
    href: "https://github.com/eastminnn/bingang",
    links: [{ label: "서비스 바로가기", href: "https://bingang.duckdns.org" }],
    image: "/projects/bingang.jpg",
    badge: "하루 평균 사용자 약 250명",
    live: true,
    detail: {
      summary: "영남대 빈 강의실을 찾아 주는 웹 서비스",
      role: "기획 · 개발 · 운영 (1인)",
      period: "2026.10 — 운영 중",
      overview:
        "공강 시간마다 빈 강의실을 찾아 건물을 돌아다니던 불편에서 시작한 서비스입니다. 학교 시간표를 수집해 지금 비어 있는 강의실과 언제까지 비는지를 건물별로 보여 줍니다. 기획부터 개발, 운영까지 혼자 맡고 있으며, 현재 하루 평균 약 250명이 사용합니다. 사용자 제보를 받아 꾸준히 개선하고 있습니다.",
      highlights: [
        { label: "하루 평균 사용자", value: "약 250명" },
        { label: "오류 없이 처리", value: "400 TPS" },
        { label: "실제 피크", value: "2.56 TPS" },
        { label: "장애 알림까지", value: "약 3분" },
      ],
      figure: {
        src: "/shots/bingang/architecture.svg",
        alt: "사용자 요청은 Caddy를 거쳐 Spring Boot API와 PostgreSQL로 가고, 수집기가 학교 시스템에서 시간표와 학사 일정을 가져오며, Prometheus·Loki·Grafana가 지표와 로그를 모아 Discord로 알리는 구조도",
        width: 1400,
        height: 640,
        caption:
          "요청 처리, 시간표 수집, 모니터링이 서버 한 대에서 돌아갑니다. 사용자가 조회할 때는 학교 시스템이 아니라 저장해 둔 DB만 봅니다.",
      },
      areas: [
        {
          title: "시간표 수집",
          design:
            "학교 시스템에서는 특정 시간에 비어 있는 강의실 목록만 볼 수 있고, 강의실별 시간표는 볼 수 없습니다.",
          decisions: [
            {
              choice: "시간 칸별 결과로 시간표 만들기",
              reason:
                "6일 × 24칸, 모두 144번을 조회합니다. 어떤 칸의 목록에 없는 강의실은 그 시간에 수업이 있다는 뜻이라, 이를 모아 강의실별 시간표를 만들고 이어지는 칸은 한 수업으로 묶었습니다.",
            },
            {
              choice: "이상한 수집 결과는 저장하지 않기",
              reason:
                "조회가 한 번이라도 실패했거나 모든 칸의 결과가 똑같으면 저장하지 않고 이전 데이터를 그대로 씁니다. 시간표가 조금 오래된 건 괜찮아도 틀리면 안 되기 때문입니다.",
            },
          ],
          troubleshooting: [
            {
              title: "야간 시간대 강의실이 전부 비어 있다고 나오던 문제",
              problem:
                "학교 시스템에서 처음 실제 데이터를 받아 보니, 야간 시간 칸에서는 모든 강의실이 비어 있었습니다.",
              cause:
                "야간 칸 코드가 주간에 이어 19번부터라고 짐작했는데, 실제로는 19·20번은 쓰지 않는 코드였고 야간은 21번부터였습니다.",
              solution:
                "참고할 문서가 없어서 칸마다 빈 강의실 수를 로그로 찍어 비교했고, 코드 번호를 바로잡은 뒤 테스트를 추가했습니다.",
              result: "15교시(22:05)까지 실제 시간표대로 나옵니다.",
            },
          ],
        },
        {
          title: "판정 정확도",
          design:
            "비어 있다고 해서 갔는데 수업 중이면 다시는 안 쓰게 됩니다. 그래서 판정이 틀리지 않게 하는 데 가장 신경을 썼습니다.",
          decisions: [
            {
              choice: "보강일 반영",
              reason:
                "추석 보강일처럼 요일이 바뀌는 날은 시간표만으로는 알 수 없습니다. 학교 홈페이지의 학사 일정을 매일 따로 가져와서, 그런 날은 지정된 요일의 시간표로 판정합니다.",
            },
            {
              choice: "연강은 한 수업으로 계산",
              reason:
                "붙어 있는 수업 두 개를 따로 계산하면, 쉬는 시간이 없는데도 곧 빈다고 나옵니다. 붙어 있는 수업은 합쳐서 실제로 비는 시각을 계산합니다.",
            },
          ],
        },
        {
          title: "용량 산정과 부하 테스트",
          decisions: [
            {
              choice: "예상 트래픽부터 계산",
              reason:
                "재학생 3만 명 중 10%가 공강 시간 1분 안에 몰린다고 보고 피크를 100 TPS로 잡았습니다. 여유를 두고 200 TPS를 목표로, 실제 쓰일 API 비율에 맞춰 k6로 부하를 줬습니다.",
            },
            {
              choice: "캐시는 아직 넣지 않음",
              reason:
                "400 TPS에서도 오류가 없었고, 출시 후 실제 피크는 2.56 TPS였습니다. 시간표가 바뀔 때마다 캐시를 맞춰야 하는 수고에 비해 얻을 게 적어서, 필요해지면 넣기로 했습니다.",
            },
          ],
          capacity: {
            title: "서버와 트래픽",
            link: {
              label: "관련해서 작성한 기술 블로그 글",
              href: "https://velog.io/@eastminn/project-2",
            },
            items: [
              { label: "서버", value: "OCI A1 · 2 OCPU · 12GB", note: "arm64" },
              {
                label: "부하 테스트",
                value: "400 TPS · 오류 0%",
                note: "서버 p95 8.1ms · CPU 최대 75%",
              },
              {
                label: "예상 피크",
                value: "100 TPS",
                note: "하루 3,000명 가정 · 평소 피크 10 TPS",
              },
              {
                label: "실제 피크",
                value: "2.56 TPS",
                note: "공개 후 24시간 · 421명 · 서버 p95 11.5ms",
              },
            ],
            figures: [
              {
                src: "/shots/bingang/stress-api.png",
                alt: "50에서 400 TPS로 부하를 올리는 동안의 API 요청 수와 응답 시간 Grafana 그래프",
                width: 1400,
                height: 798,
                caption:
                  "50 → 400 TPS로 부하를 올리는 동안의 API 지표. p95는 10ms 아래, 5xx는 0%였습니다.",
              },
              {
                src: "/shots/bingang/traffic-24h.png",
                alt: "공개 후 24시간 동안의 사용자 수, 시간대별 사용자, 건물별 조회 순위 Grafana 대시보드",
                width: 1400,
                height: 920,
                caption:
                  "에브리타임에 올린 뒤 24시간(10/30 17:00 ~ 10/31 17:00) 동안의 사용 현황.",
              },
            ],
          },
        },
        {
          title: "배포와 운영",
          decisions: [
            {
              choice: "블루-그린 배포",
              reason:
                "새 버전 컨테이너가 정상인 걸 확인한 다음에 기존 컨테이너를 내립니다. 로컬에서 재 보니 배포할 때마다 12초쯤 끊기던 요청이 0건이 됐습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "배포할수록 디스크가 차오르던 문제",
              problem:
                "공개하고 며칠 만에 디스크 사용률이 26%에서 44%까지 올라갔습니다.",
              cause:
                "배포할 때마다 서버에서 이미지를 빌드하다 보니 Docker 빌드 캐시가 계속 쌓이고 있었습니다.",
              solution:
                "처음엔 72시간 지난 캐시만 지우려 했는데, 대부분 최근 캐시라 지울 수 있는 게 0.9GB뿐이었습니다. 그래서 기간 대신 용량을 기준으로, 배포 때마다 3GB만 남기고 지우게 했습니다.",
              result:
                "빌드 캐시가 10.86GB에서 5.35GB로 줄었고, 디스크 사용률은 33%가 됐습니다.",
              metric: {
                label: "서버 디스크 사용률",
                before: "44%",
                after: "33%",
              },
              figure: {
                src: "/shots/bingang/disk.png",
                alt: "정리 직후 디스크 사용률이 44%에서 33%로 떨어지는 Grafana 그래프",
                width: 900,
                height: 400,
                caption: "캐시를 정리한 시점의 디스크 사용률.",
              },
            },
          ],
        },
        {
          title: "모니터링과 장애 알림",
          decisions: [
            {
              choice: "평소 수치를 보고 알림 기준 정하기",
              reason:
                "평소 p95가 5~12ms라서 200ms를 넘으면 알림이 오게 했습니다. API 다운 알림은 2분 이상 이어질 때만 보내서, 잠깐 재시작하는 건 넘어갑니다.",
            },
            {
              choice: "수집이 멈춰도 알림",
              reason:
                "수집이 멈추면 서버는 멀쩡한데 데이터만 오래된 상태가 됩니다. 수집기마다 마지막 성공 시각을 기록해 두고, 너무 오래되면 알림이 옵니다.",
            },
          ],
          figures: [
            {
              src: "/shots/bingang/discord-alert.png",
              alt: "API가 응답하지 않는다는 Grafana의 Discord 장애 알림",
              width: 1376,
              height: 438,
              caption:
                "운영 서버의 API를 일부러 내려 보고 받은 Discord 알림. 오기까지 약 3분 걸렸습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "DB가 멈추면 모니터링도 같이 멈추던 문제",
              problem:
                "장애 상황을 연습하려고 DB를 멈춰 봤더니, 앱은 살아 있는데 모니터링에는 서버 전체가 죽은 것처럼 보였습니다.",
              cause:
                "지표를 만들 때마다 DB를 조회하고 있어서, DB가 멈추자 지표도 같이 끊겼습니다.",
              solution:
                "지표 값은 메모리에 두고, DB는 필요할 때만 조회하게 바꿨습니다.",
              result:
                "DB가 멈춰도 지표는 계속 나와서 어디가 문제인지 바로 보입니다.",
              metric: {
                label: "지표용 DB 조회 (하루)",
                before: "5,760회",
                after: "기동 시 1회",
              },
            },
          ],
        },
        {
          title: "사용자 피드백 반영",
          notes: [
            {
              title: "제보를 받고 고친 건물 검색",
              description:
                '"IT관이 검색이 안 된다"는 제보가 들어왔습니다. 대소문자와 띄어쓰기를 무시하고 비교하게 고쳤고, 사과대·약대처럼 학생들이 줄여 부르는 이름 15개도 검색되게 했습니다.',
            },
          ],
        },
      ],
      troubleshooting: [],
    },
  },
  {
    slug: "yufesta",
    title: "YU FESTA",
    description:
      "축제 당일 2,080명이 방문한 대학 축제 서비스의 백엔드를 맡았습니다.\n소셜 로그인, 축제 지도, 익명 게시판, 신고 기능을 만들었습니다.\n우회 표현 필터를 보강해 유해 표현 차단률을 40%에서 100%로 올렸습니다.",
    tags: ["Spring Boot", "Spring Security", "JPA", "MySQL", "Redis", "OpenAI"],
    href: "https://github.com/eastminnn/yufesta-server",
    image: "/projects/yufesta.jpg",
    badge: "축제 당일 2,080명",
    detail: {
      summary: "축제 당일 2,080명이 다녀간 대학 축제 통합 모바일 웹 서비스",
      role: "백엔드",
      period: "2026.09 — 2026.10 (축제 10.02)",
      overview:
        "축제 방문객이 앱 설치 없이 QR로 접속해 공연 일정, 축제 지도와 공지를 확인하고, 인스타팅 동행 매칭과 분실물·응원 게시판을 쓰는 서비스입니다. 축제 당일 2,080명이 방문해 30,100회의 페이지뷰를 기록했습니다. 백엔드 팀에서 인증 기반, 축제 지도와 공지, 로그인 없이 쓰는 응원·분실물 게시판, 신고와 콘텐츠 안전 파이프라인을 맡았습니다.",
      highlights: [
        { label: "유해 표현 차단률", value: "40% → 100%" },
        { label: "필터 p95", value: "1,410 → 550ms" },
        { label: "신고 목록 SQL (50건)", value: "74 → 10회" },
        { label: "축제 당일 방문자", value: "2,080명" },
      ],
      areas: [
        {
          title: "익명 게시판 콘텐츠 안전",
          design:
            "로그인 없이 쓰는 응원 메시지와 분실물 게시판은 축제 당일 많은 사람에게 그대로 노출됩니다. 유해 표현은 막되, 글쓰기 자체는 멈추지 않는 것을 목표로 했습니다.",
          decisions: [
            {
              choice: "명확한 위반은 서버에서, 애매한 것만 외부 AI로",
              reason:
                "모든 글을 외부 AI에 보내면 느리고 비싸고, 외부 장애에 그대로 묶입니다. 연락처·URL 같은 패턴과 한국어 우회 표현은 서버 규칙으로 바로 거르고, 문맥 판단이 필요한 글만 소형 LLM으로 보냅니다.",
            },
            {
              choice: "검사는 비동기가 아니라 저장 전에",
              reason:
                "글을 먼저 저장하고 뒤에서 검사하면 작성 응답은 빨라지지만, 검사가 끝나기 전까지 유해 글이 잠깐 노출될 수 있습니다. 학생과 방문객 누구나 보는 학교 축제 사이트이고 응원 메시지는 작성 즉시 공개되는 만큼, 유해 글이 잠깐이라도 보이지 않는 것이 속도보다 중요하다고 판단해 저장 전에 검사합니다.",
            },
            {
              choice: "외부 분류가 실패하면 저장하고 운영자가 검토",
              reason:
                "분류 실패 시 글을 막으면 OpenAI 장애가 작성 기능 전체의 장애가 됩니다. 짧은 축제 기간에는 가용성을 우선해 SKIPPED 상태로 저장하고, 운영자 검토 목록에서 사후에 확인합니다.",
            },
            {
              choice: "작성 속도 제한도 장애 시에는 허용",
              reason:
                "익명 키당 분당 1건, IP당 분당 10건으로 도배를 막되, Redis 장애로 제한을 확인할 수 없으면 작성을 허용합니다. 로그에는 원문 대신 콘텐츠 해시와 판정 유형만 남깁니다.",
            },
          ],
          figures: [
            {
              src: "/shots/yufesta/content-filter.svg",
              alt: "글 작성이 정규식, 정규화와 한국어 규칙, 소형 LLM 순서로 검사되고 BLOCK, ALLOW, SKIPPED로 나뉘는 흐름도",
              width: 1400,
              height: 520,
              caption:
                "단계형 콘텐츠 필터. 앞 단계에서 걸린 글은 외부 API를 부르지 않습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "한국어 우회 표현을 걸러내지 못하는 콘텐츠 필터",
              problem: "Moderation API만으로는 유해 표현의 40%만 차단했습니다.",
              cause:
                "공백·특수문자·초성으로 비튼 한국어 표현을 판별하지 못했습니다.",
              solution:
                "임계값만 낮추면 우회 표현은 점수가 여전히 낮아 잘 걸리지 않고, 정상 글까지 막힐 위험만 커집니다. 모든 글을 LLM에 보내면 지연과 비용, 외부 장애 의존이 커집니다. 그래서 정규화와 한국어 규칙으로 명확한 표현은 외부 API를 부르기 전에 서버에서 바로 막고, 통과한 글만 외부 분류에 보내는 단계형 구조를 택했습니다.",
              result:
                "비공개 평가 데이터 50건(유해 30건, 정상 20건)을 같은 조건으로 측정해 차단률 40% → 100%, 정상 표현 오탐은 0%를 유지했습니다. 명확한 표현을 외부 API 호출 전에 거르면서 p95도 1,410ms → 550ms로 줄었습니다.",
              metric: {
                label: "유해 표현 차단률 · 50건",
                before: "40%",
                after: "100%",
              },
            },
            {
              title: "막을수록 새 우회 표현이 나오는 규칙 기반 필터",
              problem:
                "처음에는 속도가 가장 빠른 규칙 추가로 대응했습니다. 하지만 하나를 막으면 다른 우회 표현이 나왔고, 특정인을 겨냥한 모욕처럼 문맥을 봐야 알 수 있는 표현은 규칙으로 막기 어려웠습니다.",
              cause:
                "규칙은 이미 본 표현만 막을 수 있어 새 표현이 나올 때마다 다시 고쳐야 했고, 범용 Moderation 점수는 한국어 문맥을 충분히 판별하지 못했습니다.",
              solution:
                "명확한 패턴은 그대로 규칙으로 빠르게 거르고, 마지막 문맥 판단 단계만 YU FESTA 콘텐츠 정책을 적용한 소형 LLM(gpt-4.1-mini)으로 바꿨습니다. Structured Outputs로 ALLOW/BLOCK, 위반 유형, 신뢰도를 받아 신뢰도 기준을 설정값으로 조절하고, 타임아웃 2초와 장애 시 SKIPPED 정책은 유지했습니다.",
              result:
                "추가로 찾은 누락 표현 4건을 모두 차단하고 정상 대조군 5건은 오탐이 없었으며, 기존 평가 50건의 결과도 유지했습니다. p95는 550ms에서 887ms로 늘었지만, 막을수록 새 우회가 나오는 규칙 추가보다 문맥으로 판단하는 쪽이 낫다고 보고 이 지연을 감수했습니다. 같은 이유로 지연을 줄이는 비동기 검사 대신 저장 전 검사를 유지했습니다.",
              table: {
                columns: ["단계", "유해 표현 차단", "정상 표현 오탐", "p95"],
                rows: [
                  ["Moderation API만", "12/30 (40%)", "0/20 (0%)", "1,410ms"],
                  [
                    "+ 정규화·한국어 규칙",
                    "30/30 (100%)",
                    "0/20 (0%)",
                    "550ms",
                  ],
                  ["규칙 + 소형 LLM", "30/30 (100%)", "0/20 (0%)", "887ms"],
                ],
                note: "같은 비공개 평가 데이터 50건 기준. 소형 LLM 단계는 SKIPPED 0/50이었고, 추가로 찾은 누락 4건과 정상 대조군 5건은 별도로 확인했습니다.",
              },
            },
          ],
          notes: [
            {
              title: "축제 당일 실제 사용",
              description:
                "응원 메시지는 하루 동안 40건 작성되고 공개 조회 API는 27.7k회 호출됐으며, 서비스 전체 5xx 오류는 0건이었습니다. (CloudWatch·서버 접근 로그·DB 집계 기준)",
            },
          ],
        },
        {
          title: "신고와 운영자 관리",
          decisions: [
            {
              choice: "응원·분실물·댓글을 하나의 신고 모델로",
              reason:
                "신고는 대상 유형과 ID만 저장해, 게시판이 늘어도 신고 처리와 누적 신고 자동 숨김, 운영자 검토를 한 흐름으로 다룹니다.",
            },
            {
              choice: "삭제보다 숨김과 복구",
              reason:
                "신고, 댓글 같은 연관 데이터와 운영 이력을 보존하고, 운영자가 잘못 숨긴 글도 되돌릴 수 있게 했습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "운영자 신고 목록의 N+1 쿼리",
              problem: "신고 50건 조회에 SQL이 74번 실행됐습니다.",
              cause: "신고마다 대상 콘텐츠 상태를 따로 조회했습니다.",
              solution:
                "신고는 대상 유형과 ID만 저장하고 연관관계가 없어서 fetch join이나 @BatchSize를 쓸 수 없었습니다. 그래서 대상 ID를 유형별로 모아 IN 쿼리로 한 번에 조회하고, 필요한 값 3개만 담는 Projection으로 엔티티 연관 로딩까지 없앴습니다. 다시 늘어나지 않게 Hibernate Statistics로 쿼리 수 상한을 테스트로 고정했습니다.",
              result:
                "50건 조회 시 SQL이 74회에서 10회로 86.5% 줄었고, 쿼리 수가 다시 늘면 테스트가 실패합니다.",
              table: {
                columns: ["조회 크기", "수정 전 SQL", "수정 후 SQL"],
                rows: [
                  ["1건", "8회", "8회"],
                  ["10건", "17.5회", "8회"],
                  ["50건", "74회", "10회"],
                ],
                note: "로컬 MySQL에서 응원 17건, 분실물 17건, 댓글 16건을 준비해 같은 요청을 20회 반복한 평균. 10건 수정 전 수치에는 스케줄러 쿼리 약 0.5회가 섞여 있습니다.",
              },
              metric: {
                label: "50건 조회 시 SQL",
                before: "74회",
                after: "10회",
              },
            },
          ],
        },
        {
          title: "인증과 DB 마이그레이션",
          decisions: [
            {
              choice: "JWT는 HttpOnly 쿠키에, CSRF 보호와 함께",
              reason:
                "토큰을 스크립트에서 읽을 수 없도록 HttpOnly 쿠키에 두고, 쿠키 인증을 쓰는 만큼 CSRF 보호를 함께 적용했습니다.",
            },
            {
              choice: "배포된 마이그레이션은 절대 고치지 않기",
              reason:
                "이미 적용된 Flyway 파일을 지우거나 바꾸면 운영 DB의 이력과 어긋나 배포가 실패합니다. 아래 문제를 겪은 뒤 팀 지침으로 정했습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "배포는 성공인데 운영에는 이전 버전이 떠 있던 문제",
              problem:
                "소셜 프로필 기능을 배포했고 워크플로도 성공했지만, 운영 API 문서에는 새 필드가 보이지 않았습니다.",
              cause:
                "되돌린 기능의 Flyway V8 파일을 저장소에서 지운 뒤, 새 기능이 V8 번호를 다시 썼습니다. 운영 DB에 남은 V8 이력과 맞지 않아 새 버전이 기동에 실패했고, 이전 버전이 계속 트래픽을 받았습니다.",
              solution:
                "운영 데이터를 지우는 되돌림 대신, 과거 V8 파일을 원본 그대로 복구하고 새 변경은 V9로 옮겼습니다. V8 파일의 해시와 V9 존재 여부를 검사하는 회귀 테스트를 넣고, 배포된 마이그레이션의 삭제·수정·번호 재사용을 금지하는 규칙을 팀 지침에 추가했습니다.",
              result:
                "로컬 MySQL에서 V8과 V9가 모두 적용되고 새 필드가 API에 나오는 것을 확인했습니다. 배포 성공 표시만으로는 새 버전 반영을 보장하지 못한다는 점도 재발 방지 항목으로 정리했습니다.",
            },
          ],
        },
      ],
      troubleshooting: [],
    },
  },
  {
    slug: "ingyeongsan",
    title: "in경산",
    description:
      "경산의 장인과 상인을 만나는 로컬 관광 플랫폼의 백엔드를 맡았습니다.\n소셜 로그인, 호스트 지도, 체험 예약 API를 만들고 EC2에 배포했습니다.\n문장으로 체험을 추천하는 기능은 PGVector와 OpenAI로 만들었습니다.",
    tags: [
      "Spring Boot",
      "Spring AI",
      "MySQL",
      "PGVector",
      "AWS EC2",
      "Docker",
    ],
    href: "https://github.com/InFrame-Team/InFrame-was",
    image: "/projects/ingyeongsan.jpg",
    badge: "융합 실무경진대회 최우수상",
    detail: {
      summary:
        "경산의 장인, 청년 사업가, 골목 상인을 만나는 인물 중심 로컬 관광 플랫폼",
      role: "백엔드 (7인 팀, 백엔드 1인)",
      period: "2025.09 — 2025.11",
      overview:
        "장소가 아닌 사람을 중심으로 여행하는 서비스입니다. 지도에서 지역 호스트를 찾고, 그들이 여는 체험을 예약하며, 문장으로 원하는 체험을 추천받을 수 있습니다. 추천은 체험 정보를 임베딩해 PGVector에 저장하고 입력 문장과 비슷한 체험을 찾는 RAG 방식으로 구현했습니다. 백엔드를 혼자 맡아 설계부터 배포까지 진행했고, 영남대 융합 그룹 실무경진대회에서 최우수상을 받았습니다.",
      tasks: [
        "카카오·네이버 소셜 로그인과 JWT 인증",
        "국세청 사업자 상태 조회 API로 검증한 뒤 호스트로 전환, 체험을 가진 호스트만 보여주는 지도",
        "체험 예약·취소와 끝난 예약을 매시간 완료로 바꾸는 스케줄러",
        "PGVector와 OpenAI 임베딩으로 문장 기반 체험 추천(RAG)",
        "S3 이미지 업로드, GitHub Actions와 Docker로 EC2 자동 배포",
      ],
      flow: {
        title: "RAG 추천 구성",
        steps: [
          "체험을 등록하면 호스트 정보(이름, 카테고리, 소개, 위치)와 체험 정보(제목, 설명, 분야, 가격, 소요 시간, 인원)를 하나의 문장으로 만듭니다.",
          "이 문장을 OpenAI text-embedding-3-small로 임베딩해, 체험 ID와 함께 PGVector에 저장합니다.",
          '사용자가 "조용한 곳에서 힐링하고 싶어"처럼 문장을 입력하면, 같은 방식으로 임베딩해 가장 비슷한 체험을 찾습니다.',
          "찾은 체험 ID로 MySQL에서 최신 정보를 조회하고, 비슷한 순서대로 응답합니다.",
        ],
        reasons: [
          {
            title: "키워드가 아닌 의미로 찾기",
            description:
              '사용자는 "힐링", "친구랑"처럼 체험 제목에 없는 말로 원하는 걸 설명합니다. 키워드 검색으로는 찾을 수 없어, 문장의 의미가 가까운 체험을 찾는 임베딩 검색을 택했습니다.',
          },
          {
            title: "체험만이 아닌 호스트까지 함께 임베딩",
            description:
              'in경산은 사람을 보고 체험을 고르는 서비스라, 체험 설명만으로는 부족합니다. 호스트의 소개와 카테고리까지 한 문장에 넣어 "장인에게 배우는" 같은 요청에도 맞는 결과가 나오게 했습니다.',
          },
          {
            title: "답은 지어내지 않고 실제 데이터로",
            description:
              "LLM이 추천 문장을 생성하면 없는 체험이나 틀린 가격을 말할 수 있습니다. 검색 결과의 ID로 MySQL의 실제 데이터만 응답해, 추천에는 실제로 등록된 체험과 현재 가격만 나옵니다.",
          },
        ],
      },
      designPoints: [
        {
          title: "검색용 저장소와 원본 데이터 분리",
          description:
            "체험 정보는 MySQL에 두고, 추천용 문장과 임베딩만 PostgreSQL(PGVector)에 따로 저장했습니다. 유사도 검색으로 찾은 체험 ID로 MySQL에서 호스트까지 한 번에 조회하고, 추천 순서는 그대로 유지합니다.",
        },
        {
          title: "추천 실패가 체험 등록을 막지 않게",
          description:
            "체험을 등록할 때 임베딩 API가 실패해도 체험 저장은 롤백하지 않습니다. 외부 AI 서비스의 장애가 핵심 기능인 등록까지 번지지 않도록 했습니다.",
        },
        {
          title: "취소된 자리는 다시 예약 가능하게",
          description:
            "같은 시간대 예약 여부를 확인할 때 취소된 예약은 제외해, 누군가 취소한 시간대를 다른 사용자가 다시 예약할 수 있도록 했습니다.",
        },
      ],
      troubleshooting: [
        {
          title: "같은 이메일로 다른 소셜 로그인을 하면 실패하는 문제",
          problem:
            "카카오로 가입한 사용자가 같은 이메일의 네이버 계정으로 로그인하면 오류가 나서, 둘 중 하나로만 로그인할 수 있었습니다.",
          cause:
            "소셜 계정 ID로만 기존 사용자를 찾아, 처음 보는 소셜 계정이면 같은 이메일로 새 사용자를 만들려다 이메일 중복에 걸렸습니다.",
          solution:
            "이메일 중복 제약을 풀면 한 사람이 계정 두 개를 갖게 됩니다. 그래서 제약은 유지하고, 소셜 계정으로 찾지 못하면 이메일로 한 번 더 찾아 기존 계정으로 로그인하게 했습니다.",
          result:
            "카카오와 네이버 어느 쪽으로 로그인해도 같은 계정으로 이어지고, 한 사람의 계정이 둘로 나뉘지 않습니다.",
        },
      ],
    },
  },
];

export const education: Education[] = [
  {
    period: "2021.03 — 2027.02",
    school: "영남대학교",
    logo: "/logos/yu.png",
    major: "정보통신공학과",
    note: "학점 4.03 / 4.5",
  },
];

export const awards: Award[] = [
  {
    date: "2026.12",
    title: "Upstage AI Hackathon V.2",
    issuer: "Upstage",
    logo: "/logos/upstage.png",
    prize: "대상",
    description: "교직원의 서류 점검을 자동화하는 워크플로우 UpCheck",
  },
  {
    date: "2026.12",
    title: "오픈소스 SW개발 경진대회",
    issuer: "영남대학교",
    logo: "/logos/yu.png",
    prize: "최우수상",
    description: "AI 역량평가",
  },
  {
    date: "2025.12",
    title: "Upstage AI Agent Hackathon",
    issuer: "Upstage",
    logo: "/logos/upstage.png",
    prize: "대상",
    description: "AI 기반 재고관리 서비스 UPScript",
  },
  {
    date: "2025.11",
    title: "융합 그룹 실무경진대회",
    issuer: "영남대학교",
    logo: "/logos/yu.png",
    prize: "최우수상",
    description: "관광 웹 서비스 개발",
  },
];

export const certifications: Certification[] = [
  { date: "2026.09", name: "정보처리기사", issuer: "한국산업인력공단" },
  {
    date: "2025.07",
    name: "NAVER Cloud Platform Certified Associate",
    issuer: "NAVER Cloud",
  },
  { date: "2025.04", name: "SQLD", issuer: "한국데이터산업진흥원" },
];

export const openSource: OpenSource[] = [
  {
    date: "2026.10",
    owner: "ai-job-search-dev",
    repo: "ai-job-search",
    stars: "7만",
    pr: 690,
    prTitle:
      "fix(tools): decode saved non-UTF-8 pages by their declared charset",
    href: "https://github.com/ai-job-search-dev/ai-job-search/pull/690",
    diff: { additions: 227, deletions: 11 },
    description:
      '국내 채용 사이트에서 이 도구를 쓰다가 EUC-KR 공고의 한글이 전부 깨지는 걸 발견했습니다. 게다가 프롬프트 인젝션 검사가 깨진 글을 "안전함"으로 통과시켜, 숨어 있는 공격 문구를 잡지 못했습니다.\n\n모든 페이지의 인코딩 처리를 바꾸면 기존 사용자의 정상 페이지까지 영향을 받습니다. 그래서 UTF-8로 먼저 읽고, 실패할 때만 페이지에 선언된 인코딩을 쓰게 했습니다. 검사를 우회하는 데 쓰일 수 있는 인코딩은 막고 허용 목록에 있는 것만 받았습니다. 기존 UTF-8 사이트의 결과는 바이트 단위까지 같았고, 메인테이너 검토 후 병합되었습니다.',
    metrics: [
      { label: "깨진 문자", before: "1,008", after: "0" },
      { label: "읽힌 한글", before: "4", after: "736" },
    ],
    post: {
      label: "관련해서 작성한 기술 블로그 글",
      href: "https://velog.io/@eastminn/opensource",
    },
    tags: ["Python", "Security", "Encoding"],
  },
];

export const writing: Writing[] = [];
