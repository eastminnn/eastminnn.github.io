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

// 상세 페이지 없이 한 줄씩 보여 주는 프로젝트
export type MoreProject = {
  title: string;
  period: string;
  // 팀 규모나 수상처럼 이름 옆에 붙는 짧은 정보
  meta?: string;
  description: string;
  tags: string[];
  link?: Link;
  // 작은 대표 이미지. SVG면 직접 그린 흐름도로 보고 다크 모드에서 반전한다.
  image?: string;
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
  role: "Backend Engineer",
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
  "서비스를 *기획하고 만들어 직접 운영*하는 백엔드 개발자입니다.\n하루 250명이 쓰는 빈강을 혼자 배포하고, 지표와 알림을 보며 고칩니다.\n문제는 먼저 재현하고 측정한 뒤, 고친 결과를 숫자로 확인합니다.",
  "AI 기능도 같은 방식으로 만듭니다.\nRAG 추천은 평가셋부터 만들어 단계마다 정확도를 쟀습니다.\n요즘은 반복 업무를 *AI Agent*로 줄이는 일에 관심이 많습니다.",
];

export const experience: Experience[] = [
  {
    period: "2026.09 ~ 현재",
    role: "AI Development Team 인턴",
    company: "솔팩",
    logo: "/logos/solfac.png",
    href: "http://solfac.co.kr/",
    description:
      "재활 운동 웹앱 시제품의 백엔드를 맡았습니다.\nERD와 API를 설계하고, 운동 기록과 통계 기능을 만들었습니다.\n기관마다 볼 수 있는 데이터를 나눠 권한을 관리했습니다.",
  },
  {
    period: "2026.01 ~ 2026.12",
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
    period: "2025.03 ~ 2025.12",
    role: "백엔드 멘티",
    company: "멋쟁이사자처럼 영남대학교",
    href: "https://www.instagram.com/likelion_yu/",
    logo: "/logos/likelion.png",
    description:
      "Spring Boot와 JPA 세션, 과제로 백엔드 기초를 다졌습니다.\n연합 해커톤에 백엔드로 참가했습니다.",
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
      period: "2026.10 ~ 운영 중",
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
                "재학생 3만 명 중 10%인 하루 3,000명이 쓰고, 그 절반이 쉬는 시간 1분 안에 몰려 한 명당 API를 4번 부른다고 보고 피크를 100 TPS로 잡았습니다. 여유를 두고 200 TPS를 목표로, 실제 쓰일 API 비율에 맞춰 k6로 부하를 줬습니다.",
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
                "서버가 한 대라 롤링은 맞지 않고, 카나리는 지금 규모에 비해 복잡했습니다. 새 버전이 헬스 체크를 통과한 뒤에 기존 버전을 내리고, 실패하면 기존 버전이 그대로 서비스합니다. 전환하는 동안 두 버전이 같은 DB를 보기 때문에, 컬럼 삭제나 이름 변경은 두 번에 나눠 배포하기로 했습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "배포할 때마다 요청이 끊기던 문제",
              problem:
                "배포할 때 기존 컨테이너를 먼저 내려서, Spring Boot가 뜨는 동안 API가 응답하지 않았습니다. 블루-그린으로 바꾼 뒤에도 로컬에서 재 보니 배포마다 약 12초씩 끊겼습니다.",
              cause:
                "빌드 정보에 빌드 시각이 들어가 이미지가 매번 새것이 됐고, 그래서 API와 상관없는 Caddy까지 다시 만들어졌습니다. Caddy는 종료할 때 연결을 끝없이 기다려 Docker가 10초 뒤 강제 종료할 때까지 멈춰 있었습니다.",
              solution:
                "빌드 정보(attestation)를 꺼서 API가 바뀔 때만 API 컨테이너가 다시 만들어지게 했습니다. Caddy에는 종료 대기 시간을 3초로 걸었습니다.",
              result:
                "운영에서 초당 5건씩 6분 동안 요청을 보내며 배포했고, 1,801건이 모두 성공했습니다. 처음 운영에 적용할 때는 옛 구조를 정리하느라 11건(약 3초)이 실패했습니다.",
              metric: {
                label: "운영 배포 중 실패 요청",
                before: "11건",
                after: "0건",
              },
              table: {
                columns: ["측정", "배포 중 결과"],
                rows: [
                  ["로컬, 수정 전", "배포마다 약 12초 끊김"],
                  ["로컬, 수정 후", "실패 0건"],
                  [
                    "운영, 첫 전환 (옛 구조 정리)",
                    "3,601건 중 11건 실패 (약 3초)",
                  ],
                  ["운영, 이후 배포", "1,801건 중 0건 실패"],
                ],
                note: "k6로 GET /api/buildings를 초당 5건, 타임아웃 3초로 보내며 측정. 운영은 2026.11.23과 2026.12.04에 측정했습니다.",
              },
            },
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
                "지표 값은 메모리에 두고, DB는 5분마다 한 번만 다시 읽게 바꿨습니다. DB가 멈추면 마지막으로 읽은 값을 그대로 씁니다.",
              result:
                "DB가 멈춰도 지표는 계속 나와서 어디가 문제인지 바로 보입니다.",
              metric: {
                label: "지표용 DB 조회 (하루)",
                before: "5,760회",
                after: "288회",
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
      role: "백엔드 (백엔드 2인)",
      period: "2026.09 ~ 2026.10 (축제 10.02)",
      overview:
        "축제 방문객이 QR로 접속해 공연 일정, 지도, 공지를 보고 동행 매칭과 응원·분실물 게시판을 쓰는 서비스입니다. 축제 당일 2,080명이 방문했고 페이지뷰는 30,100회였습니다. 백엔드 팀에서 인증, 축제 지도와 공지, 로그인 없이 쓰는 게시판, 신고와 유해 표현 필터를 맡았습니다.",
      highlights: [
        { label: "유해 표현 차단률", value: "40% → 100%" },
        { label: "필터 p95", value: "1,410 → 550ms" },
        { label: "신고 목록 SQL (50건)", value: "74 → 10회" },
        { label: "축제 당일 방문자", value: "2,080명" },
      ],
      areas: [
        {
          title: "익명 게시판 유해 표현 막기",
          design:
            "로그인 없이 쓰는 게시판이라 올라온 글이 축제 당일 많은 사람에게 그대로 보입니다. 유해 표현은 막되, 필터 때문에 글쓰기가 멈추지는 않게 하는 게 목표였습니다.",
          decisions: [
            {
              choice: "확실한 건 서버에서, 애매한 것만 AI로",
              reason:
                "모든 글을 외부 AI에 보내면 느리고 비싸고, 외부 장애에도 같이 멈춥니다. 연락처·URL이나 한국어 우회 표현은 서버 규칙으로 바로 거르고, 문맥을 봐야 하는 글만 소형 LLM에 보냅니다.",
            },
            {
              choice: "검사는 저장하기 전에",
              reason:
                "먼저 저장하고 나중에 검사하면 응답은 빨라지지만, 검사가 끝날 때까지 유해 글이 보일 수 있습니다. 응원 메시지는 쓰자마자 공개되는 학교 축제 사이트라, 조금 느리더라도 저장 전에 검사했습니다.",
            },
            {
              choice: "AI가 실패하면 일단 저장하고 운영자가 확인",
              reason:
                "실패할 때 글을 막으면 OpenAI 장애가 곧 글쓰기 장애가 됩니다. 축제는 하루라 글쓰기가 멈추지 않는 쪽을 택했고, 이런 글은 SKIPPED로 저장해 운영자가 나중에 확인합니다.",
            },
            {
              choice: "도배 제한도 장애 때는 통과",
              reason:
                "익명 키당 분당 1건, IP당 분당 10건으로 도배를 막습니다. Redis 장애로 제한을 확인할 수 없으면 글쓰기는 허용합니다. 로그에는 원문 대신 해시와 판정 결과만 남깁니다.",
            },
          ],
          figures: [
            {
              src: "/shots/yufesta/content-filter.svg",
              alt: "글 작성이 정규식, 정규화와 한국어 규칙, 소형 LLM 순서로 검사되고 BLOCK, ALLOW, SKIPPED로 나뉘는 흐름도",
              width: 1400,
              height: 520,
              caption:
                "필터 흐름입니다. 앞 단계에서 걸린 글은 외부 API를 부르지 않습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "띄어쓰기·초성으로 비튼 욕설이 통과하던 문제",
              problem:
                "OpenAI Moderation API만 썼을 때 유해 표현 30건 중 12건(40%)만 막았습니다.",
              cause:
                "공백, 특수문자, 초성으로 비튼 한국어 표현은 점수가 낮게 나왔습니다.",
              solution:
                "기준 점수를 낮추면 정상 글까지 막히고, 모든 글을 LLM에 보내면 느리고 비쌉니다. 그래서 글을 정규화한 뒤 한국어 규칙으로 확실한 표현은 서버에서 먼저 막고, 통과한 글만 외부 API에 보냈습니다.",
              result:
                "평가 데이터 50건(유해 30, 정상 20)에서 차단률이 40%에서 100%가 됐고, 정상 글을 막은 건 0건이었습니다. 외부 API를 덜 부르면서 p95도 1,410ms에서 550ms로 줄었습니다.",
              metric: {
                label: "유해 표현 차단률 · 50건",
                before: "40%",
                after: "100%",
              },
            },
            {
              title: "규칙을 추가해도 새 우회 표현이 계속 나오던 문제",
              problem:
                "새로 빠져나간 표현이 보일 때마다 규칙을 추가했는데, 하나를 막으면 다른 표현이 나왔습니다. 특정인을 겨냥한 모욕처럼 문맥을 봐야 아는 표현은 규칙으로 막기도 어려웠습니다.",
              cause:
                "규칙은 이미 본 표현만 막을 수 있고, Moderation API는 한국어 문맥을 잘 판단하지 못했습니다.",
              solution:
                "규칙 단계는 그대로 두고, 마지막 단계만 축제 정책을 넣은 소형 LLM(gpt-4.1-mini)으로 바꿨습니다. Structured Outputs로 허용·차단, 위반 유형, 신뢰도를 받고, 차단 기준은 설정으로 조절합니다. 타임아웃 2초와 실패 시 SKIPPED 저장은 유지했습니다.",
              result:
                "규칙이 놓친 표현 4건을 모두 막았고, 정상 글 5건은 통과했으며, 기존 50건 결과도 그대로였습니다. p95는 550ms에서 887ms로 늘었지만, 규칙을 계속 늘리는 것보다 낫다고 보고 감수했습니다.",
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
                note: "같은 평가 데이터 50건 기준. 소형 LLM 단계에서 SKIPPED는 0건이었습니다.",
              },
            },
          ],
          notes: [
            {
              title: "축제 당일 실제 사용",
              description:
                "응원 메시지 40건이 올라왔고 공개 조회 API는 27.7k회 호출됐습니다. 서비스 전체 5xx 오류는 0건이었습니다. (CloudWatch, 접근 로그, DB 기준)",
            },
          ],
        },
        {
          title: "신고와 운영자 관리",
          decisions: [
            {
              choice: "응원·분실물·댓글을 하나의 신고 모델로",
              reason:
                "신고에는 대상 유형과 ID만 저장합니다. 게시판이 늘어나도 신고, 누적 시 자동 숨김, 운영자 검토를 한 곳에서 처리합니다.",
            },
            {
              choice: "지우지 않고 숨기기",
              reason:
                "지우면 신고와 댓글 기록도 사라지고, 잘못 처리한 글을 되돌릴 수 없습니다. 그래서 숨김 처리만 하고 운영자가 복구할 수 있게 했습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "신고 목록을 열 때 쿼리가 74번 나가던 문제",
              problem:
                "운영자 화면에서 신고 50건을 불러오면 SQL이 74번 실행됐습니다.",
              cause:
                "신고마다 대상 글의 상태를 따로 조회하는 N+1 문제였습니다.",
              solution:
                "신고는 연관관계 없이 ID만 갖고 있어 fetch join이나 @BatchSize를 쓸 수 없었습니다. 대상 ID를 유형별로 모아 IN 쿼리로 한 번에 가져오고, 필요한 값 3개만 Projection으로 받았습니다. Hibernate Statistics로 쿼리 수 상한을 테스트에 걸어 뒀습니다.",
              result:
                "50건 기준 SQL이 74회에서 10회로 줄었고, 쿼리가 다시 늘면 테스트가 실패합니다.",
              table: {
                columns: ["조회 크기", "수정 전 SQL", "수정 후 SQL"],
                rows: [
                  ["1건", "8회", "8회"],
                  ["10건", "17.5회", "8회"],
                  ["50건", "74회", "10회"],
                ],
                note: "로컬 MySQL에서 같은 요청을 20번 반복한 평균. 10건 수정 전 수치에는 스케줄러 쿼리가 약 0.5회 섞여 있습니다.",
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
              choice: "JWT는 HttpOnly 쿠키에",
              reason:
                "스크립트가 토큰을 읽지 못하게 HttpOnly 쿠키에 넣었습니다. 쿠키로 인증하니 CSRF 보호도 같이 켰습니다.",
            },
            {
              choice: "배포된 마이그레이션은 고치지 않기",
              reason:
                "이미 적용된 Flyway 파일을 지우거나 바꾸면 운영 DB 이력과 어긋나 서버가 뜨지 않습니다. 아래 문제를 겪고 팀 규칙으로 정했습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "배포는 성공인데 운영에는 이전 버전이 떠 있던 문제",
              problem:
                "새 기능을 배포했고 워크플로도 성공했는데, 운영 API 문서에 새 필드가 없었습니다.",
              cause:
                "되돌린 기능의 Flyway V8 파일을 지운 뒤 새 기능이 V8 번호를 다시 썼습니다. 운영 DB에 남은 V8 기록과 맞지 않아 새 버전은 뜨지 못했고, 이전 버전이 계속 요청을 받고 있었습니다.",
              solution:
                "운영 DB 기록을 지우는 대신 예전 V8 파일을 원본 그대로 되살리고, 새 변경은 V9로 옮겼습니다. V8 파일 해시를 확인하는 테스트를 넣고, 배포된 마이그레이션을 지우거나 고치거나 번호를 재사용하지 않는다는 규칙을 팀 지침에 추가했습니다.",
              result:
                "로컬 MySQL에서 V8과 V9가 모두 적용되고 새 필드가 나오는 것을 확인했습니다. 배포가 성공했다고 새 버전이 떠 있는 건 아니라는 점도 체크 항목에 넣었습니다.",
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
      "경산 로컬 체험 예약 서비스의 백엔드와 RAG 추천을 맡았습니다.\n대회 후 평가셋을 만들어 RAG 검색 정확도를 0.44에서 0.79로 올렸습니다.\n100명이 동시에 예약할 때 생기던 중복 예약 9건을 0건으로 막았습니다.",
    tags: ["Spring Boot", "Spring AI", "MySQL", "PGVector", "Lucene", "k6"],
    href: "https://github.com/eastminnn/InFrame-was",
    image: "/projects/ingyeongsan.jpg",
    badge: "융합 실무경진대회 최우수상",
    detail: {
      summary: "경산의 장인과 상인이 여는 체험을 찾고 예약하는 서비스",
      role: "백엔드 (7인 팀, 백엔드 1인)",
      period: "2025.09 ~ 2025.11 · 리팩토링 2026.11 ~ 2026.12",
      overview:
        "경산의 장인, 청년 사업가, 골목 상인이 여는 체험을 찾고 예약하는 서비스입니다. 7인 팀에서 백엔드를 혼자 맡아 융합 그룹 실무경진대회에서 최우수상을 받았습니다. 대회가 끝난 뒤 백엔드를 혼자 리팩토링했습니다. 추천은 문장으로 물으면 맞는 체험을 검색하고, 그 체험 정보만 근거로 추천 이유를 붙이는 RAG 방식입니다. 평가셋을 먼저 만들고 검색 단계를 하나씩 바꿔 가며 정확도를 올렸고, 예약과 좋아요에서 동시 요청이 꼬이던 문제도 고쳤습니다.",
      highlights: [
        { label: "RAG 검색 정확도", value: "0.443 → 0.794" },
        { label: "추천 이유 근거 일치", value: "92.2%" },
        { label: "동시 예약 중복", value: "9건 → 0건" },
        { label: "좋아요 동시 요청 500 응답", value: "9건 → 0건" },
      ],
      figure: {
        src: "/shots/ingyeongsan/rag-pipeline.svg",
        alt: "질문에서 가격과 인원 조건을 뽑고, pgvector 벡터 검색과 Lucene 키워드 검색 결과를 RRF로 합쳐 후보 20개를 만든 뒤, LLM이 리랭크하고 체험 정보만 근거로 추천 이유를 생성하는 흐름도",
        width: 1400,
        height: 380,
        caption:
          "추천 흐름입니다. 검색까지는 평균 0.2초지만, LLM 단계가 붙으면서 평균 응답이 약 5초가 됐습니다.",
      },
      tasks: [
        "카카오·네이버 소셜 로그인, 사업자 상태 조회로 검증하는 호스트 전환",
        "체험 예약·취소와 지난 예약을 완료로 바꾸는 스케줄러",
        "문장으로 체험을 추천하는 RAG (PGVector, Lucene, OpenAI)",
        "GitHub Actions와 Docker로 EC2 배포, k6·Grafana 부하 테스트 환경",
      ],
      areas: [
        {
          title: "RAG 추천은 평가부터",
          design:
            '"여자친구랑 주말에 갈 만한 데이트 코스"처럼 문장으로 물으면 체험을 추천하는 기능입니다. 대회 때는 체험을 임베딩해 가까운 5개를 돌려주는 벡터 검색이 전부였고, 잘 맞는지 확인해 본 적이 없었습니다.',
          decisions: [
            {
              choice: "고치기 전에 평가셋부터",
              reason:
                "합성 체험 72개와 질문 30개를 만들고, 질문마다 꼭 나와야 하는 체험과 나와도 되는 체험을 정했습니다. 바꿀 때마다 같은 평가를 돌려 nDCG@5와 응답 시간을 비교했습니다.",
            },
            {
              choice: "질문은 데이터를 안 본 쪽이 쓰기",
              reason:
                "체험 설명의 단어를 그대로 쓴 질문은 점수가 부풀어 오릅니다. 그래서 체험 데이터를 본 적 없는 별도 에이전트에게 질문을 쓰게 했습니다.",
            },
          ],
          figures: [
            {
              src: "/shots/ingyeongsan/rag-progress.png",
              alt: "단계별 nDCG@5가 0.443, 0.501, 0.591, 0.669, 0.782, 0.794로 오르고, 평균 응답 시간은 0.2초에서 리랭크 3.1초, 추천 이유 4.9초로 늘어나는 막대 차트",
              width: 2800,
              height: 1040,
              caption:
                "문서 형식 → 조건 필터 → 하이브리드 검색 → 리랭크 → 추천 이유 순으로 바꿨습니다. 정확도는 올랐지만 LLM을 붙이면서 응답이 느려졌습니다.",
            },
          ],
        },
        {
          title: "검색 정확도 올리기",
          decisions: [
            {
              choice: "가격·인원 조건은 필터로",
              reason:
                '"2만원 이하" 같은 조건은 임베딩할 글에 넣어도 점수가 오르지 않았습니다. 정규식으로 뽑아 메타데이터 필터로 걸었습니다. LLM으로도 뽑아 봤는데 정확도는 비슷하고 8배 느렸으며, 질문에 없는 조건을 붙이기도 했습니다.',
            },
            {
              choice: "키워드 검색은 Lucene + Nori",
              reason:
                "벡터 검색은 고유한 단어에 약해서 키워드 검색을 더해 RRF로 합쳤습니다. PostgreSQL pg_trgm은 두 글자 한국어 단어에서 동점이 많고, 조사가 붙으면 다른 단어로 봐서 형태소 분석기가 있는 Lucene을 골랐습니다.",
            },
            {
              choice: "기대값과 다른 추천은 리랭크로 거르기",
              reason:
                '"스쿠버다이빙 자격증"처럼 맞는 체험이 없어도 늘 5개를 추천했습니다. 유사도 하한은 정답 있는 질문과 점수가 겹쳐 정할 수 없었습니다. 후보 20개를 LLM이 다시 매기고 관련 없는 건 빼서, 이런 질문에는 빈 결과를 돌려줍니다.',
            },
            {
              choice: "리랭크 모델은 속도를 보고",
              reason:
                "gpt-4.1-mini가 정확도는 0.833으로 더 높았지만 평균 5.5초, 최대 10.6초가 걸렸습니다. gpt-5.4-nano는 0.782에 평균 3.1초, 최대 3.9초라 이쪽을 기본값으로 했습니다.",
            },
          ],
          figures: [
            {
              src: "/shots/ingyeongsan/rag-before-after.png",
              alt: "데이트 코스 질문에 기존 검색은 도자기, 요가 등을 추천했지만 개선 후에는 커플 은반지, 커플 머그컵 등 정답 체험과 추천 이유가 나오고, 스쿠버다이빙 질문에는 기존에 향수 조향 등을 추천했지만 개선 후에는 추천 없음으로 응답하는 비교 화면",
              width: 2800,
              height: 1400,
              caption: "평가 질문 30개 중 두 개의 실제 결과입니다.",
            },
          ],
        },
        {
          title: "추천 이유 생성과 LLM 장애 대비",
          decisions: [
            {
              choice: "추천 이유는 체험 정보만 근거로",
              reason:
                "LLM이 없는 시설이나 효과를 지어낼 수 있어서, 체험 정보만 주고 이유를 쓰게 했습니다. 판정 모델이 같은 주장을 질문에 따라 다르게 판정해서, 이유 90개는 직접 읽고 원문과 대조했습니다. 83개(92.2%)가 근거와 맞았고, 가격·시간·장소를 틀린 문장은 없었습니다.",
            },
            {
              choice: "LLM이 실패해도 추천은 나가게",
              reason:
                "리랭크가 실패하면 검색 순서대로, 이유 생성이 실패하면 이유 없이 응답합니다. LLM 호출은 트랜잭션 밖으로 빼고 MySQL 조회만 트랜잭션 안에 뒀습니다.",
            },
          ],
          troubleshooting: [
            {
              title: "LLM 호출 하나에 평가 전체가 멈춘 문제",
              problem:
                "리랭크 평가를 돌리던 중 프로세스가 더 이상 진행되지 않았습니다.",
              cause:
                "스레드 덤프를 보니 OpenAI 응답을 계속 기다리고 있었습니다. HTTP 호출에 시간 제한이 없었고, 재시도도 기본 10번이었습니다.",
              solution:
                "연결 3초, 응답 20초로 제한하고 재시도는 2번으로 줄였습니다. 응답 대기 시간을 1ms로 두고 돌려 OpenAI 호출에 실제로 걸리는지 확인했습니다.",
              result:
                "응답 없는 호출은 20초 안에 끊기고, 위의 대체 동작으로 넘어갑니다. 운영에서 같은 일이 생겨도 요청 스레드가 하염없이 묶여 있지 않습니다.",
            },
          ],
          notes: [
            {
              title: "남은 과제: 응답 시간과 커넥션",
              description:
                "추천 응답이 평균 약 5초입니다. 목록을 먼저 보내고 이유는 따로 받아 오면 목록은 3초 안에 보여 줄 수 있습니다. 또 OSIV가 켜져 있어서 웹 요청에서는 LLM을 기다리는 동안에도 DB 커넥션이 유지될 수 있습니다. 끄면 다른 API의 지연 로딩에 영향이 있어 따로 확인할 작업으로 남겼습니다.",
            },
          ],
        },
        {
          title: "동시 요청",
          troubleshooting: [
            {
              title: "같은 시간대에 예약이 여러 건 잡히던 문제",
              problem:
                "같은 체험의 같은 시간대에 10명이 동시에 예약하면 10건이 모두 저장됐습니다.",
              cause:
                '예약은 "이 시간대에 예약이 있나 조회 → 없으면 저장" 순서라, 동시에 들어온 요청이 모두 "없음"을 보고 저장했습니다.',
              solution:
                "예약 전에 체험 행에 SELECT ... FOR UPDATE를 걸어 같은 체험의 요청이 차례로 처리되게 했습니다. 취소된 예약이 행으로 남아 있어 유니크 제약은 쓸 수 없었고, 낙관적 락은 비교할 버전이 없었습니다. 대신 같은 체험의 예약은 시간대가 달라도 한 줄로 처리됩니다. 그래서 락 대기는 MySQL 기본 50초 대신 3초로 두고, 넘으면 500 대신 503으로 응답합니다.",
              result:
                "k6로 100명이 같은 시간대에 동시 예약했을 때 중복이 9건에서 0건이 됐습니다. 이 상황에서 p95는 113ms에서 335ms로 늘었지만, 흩어진 부하(초당 100건)에서는 차이가 없었습니다.",
              metric: {
                label: "100명 동시 예약 시 중복",
                before: "9건",
                after: "0건",
              },
              table: {
                columns: ["방법", "결과"],
                rows: [
                  ["수정 전", "10건 저장"],
                  [
                    "synchronized",
                    "2건 저장. 락이 풀린 뒤 커밋 전 틈에 다음 요청이 들어옴",
                  ],
                  [
                    "예약 범위 FOR UPDATE",
                    "1건이지만 데드락 9건. 갭 락끼리는 서로 막지 않아 모두 통과한 뒤 INSERT에서 충돌함",
                  ],
                  ["체험 행 FOR UPDATE (적용)", "1건 저장, 나머지 409"],
                ],
                note: "10명 동시 예약을 20번 반복한 테스트 기준",
              },
            },
            {
              title: "좋아요를 연달아 누르면 500이 나던 문제",
              problem:
                "같은 사용자가 좋아요를 빠르게 여러 번 누르면 좋아요가 요청 수만큼 저장되고, 취소할 때는 10건 중 9건이 500으로 응답했습니다.",
              cause:
                "중복을 막는 제약이 없었습니다. 유니크 제약을 건 뒤에는 데드락이 남았는데, SHOW ENGINE INNODB STATUS로 보니 삭제 표시된 레코드에 두 INSERT가 S 락을 함께 잡고 서로의 삽입을 막고 있었습니다. MySQL 세션 3개로 같은 로그를 재현했습니다.",
              solution:
                '유니크 제약을 걸고, 제약 위반은 "이미 좋아요"로 보고 정상 응답했습니다. 토글은 다시 실행해도 안전해서 데드락이면 잠깐 기다렸다가 최대 3번 재시도합니다.',
              result:
                "동시 요청 10건을 20번 반복해도 좋아요는 최대 1개만 남고, 500 응답은 0건입니다.",
              metric: {
                label: "동시 요청 10건 중 500 응답",
                before: "9건",
                after: "0건",
              },
            },
          ],
          notes: [
            {
              title: "재현 테스트부터",
              description:
                "스레드 10개를 동시에 출발시키는 테스트를 20번 반복합니다. 고치기 전 코드에서 20번 모두 실패하는 걸 먼저 확인하고 고쳤습니다. 테스트 150개는 PR마다 GitHub Actions에서 돌아갑니다.",
            },
          ],
        },
        {
          title: "로그인과 권한",
          notes: [
            {
              title: "가입할 때 권한을 고를 수 있던 문제",
              description:
                "회원가입 요청에 role을 넣으면 호스트로 가입됐습니다. 가입은 항상 일반 회원으로 하고, 호스트 전환은 사업자 검증을 거치는 API로만 가능하게 했습니다.",
            },
            {
              title: "이메일만 같으면 남의 계정에 로그인되던 문제",
              description:
                "소셜 로그인 이메일이 기존 계정과 같으면 그 계정으로 로그인됐습니다. 같은 소셜 계정일 때만 같은 사람으로 보고, 이메일만 같으면 연결하지 않도록 바꿨습니다.",
            },
            {
              title: "토큰이 URL에 남던 문제",
              description:
                "로그인 후 토큰을 ?token=으로 넘겨 서버 로그와 Referer에 남았습니다. 브라우저가 서버로 보내지 않는 #token=으로 바꿨습니다.",
            },
          ],
        },
      ],
      troubleshooting: [],
    },
  },
];

export const moreProjects: MoreProject[] = [
  {
    title: "fraud-detection",
    image: "/projects/more/fraud-detection.svg",
    period: "2026.09",
    meta: "1인",
    description:
      "로그인 실패를 Redis로 실시간 집계해 브루트포스 공격 계정을 차단합니다. 집계와 차단 판정을 Lua 스크립트 하나로 묶어, 동시 요청 20건에도 차단은 한 번만 실행됩니다.",
    tags: ["Spring Boot", "Redis", "PostgreSQL", "k6"],
    link: {
      label: "GitHub",
      href: "https://github.com/eastminnn/fraud-detection",
    },
  },
  {
    title: "낙찰",
    image: "/projects/more/nackchal.jpg",
    period: "2026.10",
    meta: "1인",
    description:
      "2~4명이 한 방에 모여 실시간으로 입찰하는 3D 인형 경매 게임입니다. 입찰과 라운드 진행을 WebSocket으로 주고받습니다.",
    tags: ["Spring Boot", "WebSocket", "React Three Fiber"],
    link: { label: "GitHub", href: "https://github.com/eastminnn/nackchal" },
  },
  {
    title: "땅땅땅",
    image: "/projects/more/ddangddang.jpg",
    period: "2026.11",
    meta: "4인 팀 · 창업 해커톤 장려상",
    description:
      "살지 말지 고민을 올리면 AI 검사와 변호사가 다투고 AI 판사가 판결하는 앱입니다. AI 재판 엔진을 맡았습니다.",
    tags: ["Next.js", "Supabase", "Claude"],
  },
  {
    title: "공지비서",
    image: "/projects/more/gongjibiseo.svg",
    period: "2026.10",
    meta: "1인",
    description:
      "학교 게시판 7곳의 공지를 모아 LLM으로 자격 조건을 구조화하고, 학생 프로필과 대조해 해당하는 공지만 골라 주는 AI 에이전트입니다. 숫자와 날짜 비교는 코드가 하고 의미 판단만 모델에 맡겼으며, 신청서(HWPX) 초안까지 만듭니다.",
    tags: ["Python", "FastAPI", "OpenAI", "React"],
  },
  {
    title: "Bridgee",
    image: "/projects/more/bridgee.jpg",
    period: "2025.08",
    meta: "6인 팀 · 백엔드 2인 · 연합 해커톤 2차 심사",
    description:
      "경산 소상공인과 학생을 잇는 공모전 플랫폼입니다. 백엔드에서 ERD 설계, 마감 스케줄러, 배포를 맡았습니다.",
    tags: ["Spring Boot", "JPA", "MySQL"],
    link: {
      label: "GitHub",
      href: "https://github.com/Likelion-YeungNam-Univ/CoCoNut-was",
    },
  },
];

export const education: Education[] = [
  {
    period: "2021.03 ~ 2027.02",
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
    description: "교직원 서류 점검 자동화 워크플로우 UpCheck",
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
    date: "2026.12",
    title: "MIDAS GROUP 성과 발표회",
    issuer: "영남대학교",
    logo: "/logos/yu.png",
    prize: "최우수상",
    description: "활동 성과 발표",
  },
  {
    date: "2026.12",
    title: "제2회 융합그룹 창업 해커톤",
    issuer: "영남대학교",
    logo: "/logos/yu.png",
    prize: "장려상",
    description: "AI 판결 앱 땅땅땅의 AI 엔진",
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
    description: "관광 웹 서비스 in경산",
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
    date: "2026.12",
    owner: "langchain4j",
    repo: "langchain4j",
    stars: "1.3만",
    pr: 6769,
    prTitle:
      "feat(typesafe): expose the request ID in the decision response metadata",
    href: "https://github.com/langchain4j/langchain4j/pull/6769",
    diff: { additions: 235, deletions: 6 },
    description:
      "TypeSafe 판정 API는 응답마다 요청 ID를 헤더로 내려 줍니다. 판정이 왜 그렇게 나왔는지 문의하거나 실패 원인을 찾을 때 필요한 값인데, LangChain4j의 TypeSafe 모듈은 응답 본문만 읽어서 이 ID를 꺼낼 방법이 없었습니다.\n\n새 방식을 만들지 않고, OpenAI와 Gemini 모듈이 이미 쓰는 제공자별 메타데이터 구조를 그대로 따랐습니다. 동기와 비동기 호출 모두에서 요청 ID와 원본 HTTP 응답을 꺼낼 수 있게 했고, 헤더를 보내지 않는 서버에서는 null이 나오게 했습니다. 이슈를 먼저 올리고 테스트와 문서를 함께 보냈으며, 메인테이너 검토 후 병합되었습니다.",
    metrics: [],
    tags: ["Java", "LLM", "HTTP"],
  },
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
