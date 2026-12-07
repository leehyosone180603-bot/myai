/* =============================================================
   posts.js — 사이트의 데이터 계층 (글·카테고리)
   -------------------------------------------------------------
   ▶ 새 글 추가 방법
     1) /posts/_template.html 을 복사해 /posts/<슬러그>.html 로 저장하고 내용 작성
     2) 아래 POSTS 배열 "맨 위"에 한 줄 추가 (최신 글이 위로 오도록)
        { id, title, summary, category, date, url, image }
     - category 값은 아래 CATEGORIES 의 키(slug)와 일치해야 합니다.
     - date 는 "YYYY.MM.DD" 형식(문자열 정렬로 최신순 처리).
     - image 는 카드 썸네일 경로(/img/... , 가급적 실제 사진 권장).
   ============================================================= */

/* 카테고리: slug(키) → {name 표시명, ready 준비 여부, color 포인트색} */
var CATEGORIES = {
  fortune:   { name: "별자리·MBTI",         ready: true,  color: "#7048e8" },
  life:      { name: "생활정보",          ready: false, color: "#1098ad" },
  column:    { name: "칼럼",              ready: false, color: "#c2255c" }
};

/* 상단 네비게이션에 노출할 카테고리 순서 */
var NAV_ORDER = ["fortune", "life", "column"];

/* 글 목록: 최신 글이 배열 맨 위 */
var POSTS = [
  { id: "mbti-compatibility", title: "MBTI 궁합 — 두 유형 궁합 보기 + 16유형 성격", summary: "내 MBTI·상대 MBTI만 고르면 궁합 등급과 한줄평이 바로. 16유형 성격·잘 맞는 유형까지 정리.", category: "fortune", date: "2026.10.19", url: "/posts/mbti-compatibility.html", image: "" },
  { id: "zodiac-sign", title: "오늘의 별자리 운세 + 성격·궁합 — 생일로 내 별자리 찾기", summary: "생일만 넣으면 내 별자리·성격과 오늘의 운세(매일 갱신), 상대 별자리 궁합 점수까지 바로 확인.", category: "fortune", date: "2026.10.19", url: "/posts/zodiac-sign.html", image: "" },
  { id: "zodiac-aries", title: "양자리 성격·궁합·오늘의 운세 (3/21 ~ 4/19)", summary: "양자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 양자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-aries.html", image: "" },
  { id: "zodiac-taurus", title: "황소자리 성격·궁합·오늘의 운세 (4/20 ~ 5/20)", summary: "황소자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 황소자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-taurus.html", image: "" },
  { id: "zodiac-gemini", title: "쌍둥이자리 성격·궁합·오늘의 운세 (5/21 ~ 6/21)", summary: "쌍둥이자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 쌍둥이자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-gemini.html", image: "" },
  { id: "zodiac-cancer", title: "게자리 성격·궁합·오늘의 운세 (6/22 ~ 7/22)", summary: "게자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 게자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-cancer.html", image: "" },
  { id: "zodiac-leo", title: "사자자리 성격·궁합·오늘의 운세 (7/23 ~ 8/22)", summary: "사자자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 사자자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-leo.html", image: "" },
  { id: "zodiac-virgo", title: "처녀자리 성격·궁합·오늘의 운세 (8/23 ~ 9/22)", summary: "처녀자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 처녀자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-virgo.html", image: "" },
  { id: "zodiac-libra", title: "천칭자리 성격·궁합·오늘의 운세 (9/23 ~ 10/23)", summary: "천칭자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 천칭자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-libra.html", image: "" },
  { id: "zodiac-scorpio", title: "전갈자리 성격·궁합·오늘의 운세 (10/24 ~ 11/22)", summary: "전갈자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 전갈자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-scorpio.html", image: "" },
  { id: "zodiac-sagittarius", title: "사수자리 성격·궁합·오늘의 운세 (11/23 ~ 12/21)", summary: "사수자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 사수자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-sagittarius.html", image: "" },
  { id: "zodiac-capricorn", title: "염소자리 성격·궁합·오늘의 운세 (12/22 ~ 1/19)", summary: "염소자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 염소자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-capricorn.html", image: "" },
  { id: "zodiac-aquarius", title: "물병자리 성격·궁합·오늘의 운세 (1/20 ~ 2/18)", summary: "물병자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 물병자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-aquarius.html", image: "" },
  { id: "zodiac-pisces", title: "물고기자리 성격·궁합·오늘의 운세 (2/19 ~ 3/20)", summary: "물고기자리 성격·강점·약점, 연애·직업운, 궁합, 오늘의 물고기자리 운세까지 정리.", category: "fortune", date: "2026.10.18", url: "/posts/zodiac-pisces.html", image: "" },
  { id: "istj-man-traits", title: "ISTJ 남자 특징 — 원칙적이고 든든한 현실주의자의 성향", summary: "MBTI ISTJ 남자의 특징인 책임감, 원칙주의, 현실적 사고, 신뢰성과 연애·직장에서의 성향, 강점과 약점을 정리했습니다.", category: "fortune", date: "2026.07.05", url: "/blog/istj-man-traits/", image: "/img/istj-man-traits.svg" },
  { id: "istj-woman-traits", title: "ISTJ 여자 특징 — 야무지고 신뢰감 있는 현실주의자의 성향", summary: "MBTI ISTJ 여자의 특징인 책임감, 계획성, 현실적 사고, 신뢰성과 연애·인간관계에서의 성향, 강점과 약점을 정리했습니다.", category: "fortune", date: "2026.07.05", url: "/blog/istj-woman-traits/", image: "/img/istj-woman-traits.svg" },
  { id: "twelve-zodiac-order", title: "십이간지 순서 — 십이지(十二支) 한자와 읽는 법 총정리", summary: "십이간지(십이지)의 한자 순서인 자축인묘진사오미신유술해를 한자·독음·동물과 함께 표로 정리했습니다. 십이지 순서를 한눈에 확인하세요.", category: "fortune", date: "2026.07.05", url: "/blog/twelve-zodiac-order/", image: "/img/twelve-zodiac-order.svg" },
  { id: "zodiac-animals-order", title: "12간지 동물 순서 — 띠 동물 열두 마리 순서와 유래", summary: "12간지 동물 순서인 쥐·소·호랑이·토끼·용·뱀·말·양·원숭이·닭·개·돼지를 정리했습니다. 각 띠 동물의 순서와 유래를 확인하세요.", category: "fortune", date: "2026.07.05", url: "/blog/zodiac-animals-order/", image: "/img/zodiac-animals-order.svg" },
];

/* 최신순 정렬된 배열 반환 (date 문자열 내림차순, 동일 날짜는 입력 순서 유지) */
function getPostsSorted() {
  return POSTS.slice().sort(function (a, b) {
    return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0);
  });
}

/* 특정 카테고리 글만 반환 */
function getPostsByCategory(slug) {
  return getPostsSorted().filter(function (p) { return p.category === slug; });
}

/* 브라우저(window)와 Node(require) 양쪽에서 사용 가능하도록 노출 */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { CATEGORIES: CATEGORIES, NAV_ORDER: NAV_ORDER, POSTS: POSTS, getPostsSorted: getPostsSorted, getPostsByCategory: getPostsByCategory };
}
