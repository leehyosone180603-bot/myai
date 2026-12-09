/*
 * 건강상자(calcbox.kr) - 블로그 글 목록 데이터
 * ==================================================================
 * ▷ 새 글을 추가하는 방법 (자세한 규칙은 /CLAUDE.md)
 *   1) posts/_template.html 을 복사해 posts/<slug>.html 을 만듭니다.
 *   2) 아래 POSTS 배열의 "맨 위"에 한 줄(객체)을 추가합니다. (앞쪽일수록 최신글)
 *   {
 *     id: "unique-slug",              // 파일명과 같은 영문 슬러그
 *     title: "글 제목",
 *     summary: "홈/목록에 노출될 1~2줄 요약",
 *     category: "food",               // "food"(건강음식) 또는 "info"(건강정보)
 *     date: "2026-11-22",             // 작성일 (YYYY-MM-DD)
 *     url: "/posts/unique-slug.html",
 *     image: "/img/unique-slug-1.jpg", // 대표(히어로) 사진
 *   }
 *   3) python3 scripts/site_check.py --sitemap  → 점검 + sitemap.xml 갱신
 * ==================================================================
 */

/* 카테고리 정의 (ready:false = 준비중, 클릭 시 준비중 안내) */
const CATEGORIES = {
  food:     { slug: "food",     name: "건강음식", ready: false, desc: "제철 식재료의 영양, 고르는 법, 영양을 덜 잃는 조리법과 먹을 때 주의할 점" },
  info:     { slug: "info",     name: "건강정보", ready: true,  desc: "근골격·신경계 통증의 증상과 원인, 집에서의 관리, 병원에 가야 하는 신호" },
  exercise: { slug: "exercise", name: "건강운동", ready: false },
  diet:     { slug: "diet",     name: "다이어트", ready: false },
  disease:  { slug: "disease",  name: "질환·병",  ready: false },
  life:     { slug: "life",     name: "생활정보", ready: false },
};

/* 상단 네비게이션에 노출할 순서 */
const NAV_ORDER = ["info", "food", "exercise", "diet", "disease", "life"];

/*
 * 실제 발행 글 목록 (최신 글이 위로).
 * 새 글을 추가할 때 이 배열 맨 위에 객체를 추가하세요.
 */
const POSTS = [
  {
    id: "cervical-disc-symptoms",
    title: "목디스크 초기 증상, 단순 목통증과 어떻게 다를까",
    summary: "목에만 머무는 뻐근함과 팔·손으로 뻗치는 저림을 구분하는 법, 바로 병원에 가야 할 신호, 책상 앞에서 목을 지키는 자세 습관을 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/cervical-disc-symptoms.html",
    image: "/img/cervical-disc-symptoms-1.jpg",
  },
  {
    id: "rotator-cuff-pain",
    title: "팔 올릴 때 어깨가 아프다면, 회전근개 이야기",
    summary: "머리 감기·옷 입기처럼 팔을 올릴 때 콕 쑤시는 어깨 통증. 오십견과의 차이, 밤에 아픈 이유, 집에서 조심할 동작과 병원 신호를 담았습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/rotator-cuff-pain.html",
    image: "/img/rotator-cuff-pain-1.jpg",
  },
  {
    id: "shin-splints-pain",
    title: "달리기 후 앞정강이 통증, 신스프린트 다스리기",
    summary: "운동량을 갑자기 늘린 뒤 앞정강이가 뻐근할 때. 피로골절과 구분하는 법, 통증을 키우는 습관, 쉬면서 회복하는 순서를 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/shin-splints-pain.html",
    image: "/img/shin-splints-pain-1.jpg",
  },
  {
    id: "tennis-golfer-elbow",
    title: "팔꿈치 바깥·안쪽 통증, 테니스엘보와 골프엘보",
    summary: "라켓을 안 잡아도 집안일·마우스로 생기는 팔꿈치 통증. 바깥쪽과 안쪽 통증의 차이, 손목을 쉬게 하는 법과 병원 신호를 담았습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/tennis-golfer-elbow.html",
    image: "/img/tennis-golfer-elbow-1.jpg",
  },
  {
    id: "dequervain-wrist",
    title: "엄지쪽 손목이 시큰, 엄마 손목(손목 건초염)",
    summary: "아이를 안거나 엄지를 쓸 때 손목 엄지쪽이 시큰할 때. 집에서 해 보는 자가 확인법, 손목을 쉬게 하는 법과 보호대 활용을 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/dequervain-wrist.html",
    image: "/img/dequervain-wrist-1.jpg",
  },
  {
    id: "cubital-tunnel-numbness",
    title: "새끼손가락이 저릿, 팔꿈치터널증후군 이야기",
    summary: "손목이 아니라 팔꿈치가 원인인 손저림. 손목터널과 구분하는 법, 밤에 팔 펴고 자는 요령과 병원에 가야 할 신호를 담았습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/cubital-tunnel-numbness.html",
    image: "/img/cubital-tunnel-numbness-1.jpg",
  },
  {
    id: "trigger-finger",
    title: "손가락이 딸깍 걸릴 때, 방아쇠수지 다스리기",
    summary: "아침에 손가락이 뻣뻣하고 굽혔다 펼 때 딸깍 걸릴 때. 왜 생기는지, 손을 쉬게 하는 법, 당뇨와의 관계와 치료 방향을 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/trigger-finger.html",
    image: "/img/trigger-finger-1.jpg",
  },
  {
    id: "disc-vs-stenosis",
    title: "허리디스크와 척추관협착증, 뭐가 다를까",
    summary: "같은 허리·다리 통증이라도 '숙일 때 편한가 걸을 때 편한가'로 갈립니다. 두 질환의 차이와 생활 관리, 응급 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/disc-vs-stenosis.html",
    image: "/img/disc-vs-stenosis-1.jpg",
  },
  {
    id: "sciatica-leg-pain",
    title: "엉덩이에서 다리로 뻗치는 통증, 좌골신경통",
    summary: "한쪽 엉덩이에서 허벅지 뒤·종아리로 찌릿하게 뻗치는 통증. 오래 앉는 습관과의 관계, 집에서의 관리와 병원 신호를 담았습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/sciatica-leg-pain.html",
    image: "/img/sciatica-leg-pain-1.jpg",
  },
  {
    id: "hip-joint-pain",
    title: "사타구니·엉덩이가 아플 때, 고관절 통증 살피기",
    summary: "양반다리가 불편하고 사타구니가 결릴 때. 허리·무릎 통증과 헷갈리는 이유, 자가로 살펴보는 법과 넘어진 뒤 꼭 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/hip-joint-pain.html",
    image: "/img/hip-joint-pain-1.jpg",
  },
  {
    id: "tailbone-pain",
    title: "앉을 때 꼬리뼈가 아프다면, 미골통 다스리기",
    summary: "딱딱한 의자에 오래 앉거나 넘어진 뒤 꼬리뼈가 아플 때. 앉을 때·일어설 때 아픈 이유, 방석과 자세로 통증을 줄이는 법을 담았습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/tailbone-pain.html",
    image: "/img/tailbone-pain-1.jpg",
  },
  {
    id: "achilles-tendinitis",
    title: "발뒤꿈치 뒤가 아플 때, 아킬레스건염 다스리기",
    summary: "아침 첫발이나 운동 시작 때 발뒤꿈치 뒤가 뻣뻣할 때. 종아리와의 관계, 무리를 줄이며 회복하는 순서와 응급 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/achilles-tendinitis.html",
    image: "/img/achilles-tendinitis-1.jpg",
  },
  {
    id: "night-leg-cramps",
    title: "자다가 종아리에 쥐가 날 때, 야간 다리 경련",
    summary: "한밤중 종아리에 쥐가 났을 때 바로 푸는 법, 수분·스트레칭 같은 예방 습관, 혈전처럼 병원을 찾아야 할 신호를 담았습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/night-leg-cramps.html",
    image: "/img/night-leg-cramps-1.jpg",
  },
  {
    id: "ankle-sprain-care",
    title: "발목 삐끗한 뒤, 제대로 관리하고 재발 막기",
    summary: "삔 직후 며칠을 어떻게 보내느냐가 중요합니다. 초기 냉찜질·압박·거상 요령, 골절 의심 신호, 재발을 막는 균형 운동을 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/ankle-sprain-care.html",
    image: "/img/ankle-sprain-care-1.jpg",
  },
  {
    id: "bunion-foot-pain",
    title: "엄지발가락이 휘고 밑동이 아플 때, 무지외반증",
    summary: "엄지발가락이 둘째 쪽으로 휘고 밑동이 신발에 쓸려 아플 때. 진행을 늦추는 신발과 습관, 수술을 고려하는 시점을 담았습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/bunion-foot-pain.html",
    image: "/img/bunion-foot-pain-1.jpg",
  },
  {
    id: "peripheral-neuropathy",
    title: "손발 끝이 저리고 둔할 때, 말초신경병증과 당뇨",
    summary: "양쪽 손발 끝이 저릿하고 감각이 둔해질 때. 당뇨와의 관계, 발 상처를 못 느껴 생기는 위험, 매일 하는 발 점검을 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/peripheral-neuropathy.html",
    image: "/img/peripheral-neuropathy-1.jpg",
  },
  {
    id: "postherpetic-neuralgia",
    title: "대상포진 물집은 나았는데 아플 때, 포진 후 신경통",
    summary: "물집이 아문 자리가 계속 타는 듯 아플 때. 옷깃만 스쳐도 아픈 이유, 통증을 다스리는 생활 관리와 예방을 간병 경험으로 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/postherpetic-neuralgia.html",
    image: "/img/postherpetic-neuralgia-1.jpg",
  },
  {
    id: "trigeminal-neuralgia",
    title: "얼굴 한쪽이 번개처럼 아플 때, 삼차신경통",
    summary: "세수·양치할 때 뺨이나 턱 한쪽이 번개처럼 찌릿할 때. 치통과 헷갈리는 이유, 통증을 유발하는 자극과 치료 방향을 담았습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/trigeminal-neuralgia.html",
    image: "/img/trigeminal-neuralgia-1.jpg",
  },
  {
    id: "bells-palsy-response",
    title: "아침에 얼굴 한쪽이 안 움직일 때, 벨마비 대응",
    summary: "자고 일어나 한쪽 얼굴이 처지고 눈이 안 감길 때. 뇌졸중과 구분하는 법, 빨리 진료가 중요한 이유와 눈 보호 요령을 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/bells-palsy-response.html",
    image: "/img/bells-palsy-response-1.jpg",
  },
  {
    id: "headache-location-guide",
    title: "두통, 위치마다 다른 의미와 위험한 신호",
    summary: "조이는 두통, 한쪽이 욱신거리는 두통, 눈 주위가 쑤시는 두통을 살피는 법과, 당장 응급실로 가야 할 위험한 두통 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/headache-location-guide.html",
    image: "/img/headache-location-guide-1.jpg",
  },
];

/* 다른 스크립트(site.js·home.js·category.js)에서 쓰도록 전역에 노출 */
if (typeof window !== "undefined") {
  window.CATEGORIES = CATEGORIES;
  window.NAV_ORDER = NAV_ORDER;
  window.POSTS = POSTS;
}
/* Node(점검 스크립트)에서도 읽을 수 있게 */
if (typeof module !== "undefined") module.exports = { CATEGORIES, NAV_ORDER, POSTS };
