# 검색엔진 등록용 클로드 확장프로그램 프롬프트 (healthfortune.co.kr)

> 사용법: 크롬에서 **구글 서치콘솔 / 네이버 서치어드바이저에 먼저 로그인**한 뒤,
> 아래 블록을 통째로 복사해 클로드 크롬 확장프로그램 대화창에 붙여넣으세요.
> 확장프로그램이 브라우저를 직접 조작해 등록/확인을 진행합니다.

---

## ① 구글 서치콘솔 — 신규 페이지 색인 요청 프롬프트

```
너는 구글 서치콘솔(Google Search Console)에서 내 사이트 healthfortune.co.kr 의
신규 페이지들을 색인 요청(Request Indexing)하는 작업을 해줘.

[사전 조건]
- 나는 이미 https://search.google.com/search-console 에 로그인되어 있어.
- 속성(property)은 healthfortune.co.kr 이야. 현재 선택된 속성이 다르면 좌측 상단
  속성 선택 드롭다운에서 healthfortune.co.kr(도메인 또는 URL 접두어)로 바꿔줘.

[1단계 — 사이트맵 먼저 확인]
1. 좌측 메뉴 '색인 생성 > Sitemaps'(사이트맵)로 이동해.
2. 'sitemap.xml' 이 제출돼 있는지 확인하고, 없으면 '새 사이트맵 추가' 칸에
   sitemap.xml 을 입력해 제출해줘. 상태가 '성공'인지 확인해.

[2단계 — 우선순위 URL 색인 요청]
아래 6개(신규 계산기)를 가장 먼저 처리해. 상단 '모든 URL 검사' 검색창에
URL을 하나씩 붙여넣고 검사 → 결과가 'URL이 Google에 등록되어 있지 않음'이거나
최신 상태가 아니면 '색인 생성 요청' 버튼을 눌러줘. 요청이 접수되면 다음 URL로 넘어가.

https://healthfortune.co.kr/capital-gains-tax/
https://healthfortune.co.kr/acquisition-tax/
https://healthfortune.co.kr/annual-leave/
https://healthfortune.co.kr/rent-conversion/
https://healthfortune.co.kr/parental-leave-pay/
https://healthfortune.co.kr/car-tax/

[3단계 — 할당량 처리]
- 구글은 하루 수동 색인 요청에 한도(대략 10여 건)가 있어. '할당량 초과(quota
  exceeded)' 메시지가 뜨면 거기서 멈추고, 처리한 URL과 남은 URL을 알려줘.
  남은 건 사이트맵으로 자연 색인되니 내일 이어서 하면 돼.

[4단계 — 결과 보고]
처리한 모든 URL을 표로 정리해줘:
| URL | 검사 전 상태 | 색인요청 여부 | 비고 |
그리고 사이트맵 제출 상태(성공/오류/발견된 URL 수)도 한 줄로 알려줘.

주의: 로그인·결제·개인정보 입력 화면은 건드리지 말고, 색인 요청 외의 설정은
변경하지 마. 모르는 팝업이 뜨면 멈추고 나한테 물어봐.
```

---

## ② 네이버 서치어드바이저 — 미등록 링크 확인 + 수집 요청 프롬프트

```
너는 네이버 서치어드바이저(searchadvisor.naver.com)에서 내 사이트
healthfortune.co.kr 의 페이지 중 '네이버에 아직 등록(수집)되지 않은 링크'를
찾아내고, 그 링크들을 웹페이지 수집 요청하는 작업을 해줘.

[사전 조건]
- 나는 https://searchadvisor.naver.com 웹마스터도구에 로그인돼 있어.
- 등록된 사이트는 healthfortune.co.kr 이야.

[1단계 — 사이트맵/기본 상태 확인]
1. 웹마스터도구에서 healthfortune.co.kr 사이트를 선택해.
2. '요청 > 사이트맵 제출' 에서 sitemap.xml 이 제출돼 있는지 확인하고,
   없으면 sitemap.xml 을 제출해줘.

[2단계 — 미등록(미수집) 링크 찾기]
아래 '확인 대상 URL' 각각에 대해, 새 탭에서 네이버 통합검색으로
등록 여부를 확인해줘. 방법:
  https://search.naver.com/search.naver?query=site%3A<URL> 형태로 접속
  (예: site:healthfortune.co.kr/car-tax/)
- 검색 결과에 해당 페이지가 나오면 → '등록됨'
- '검색결과가 없습니다' 또는 해당 페이지가 안 나오면 → '미등록'
각 URL의 등록/미등록을 기록해줘.

확인 대상 URL(신규 계산기 6종 — 우선 처리):
https://healthfortune.co.kr/capital-gains-tax/
https://healthfortune.co.kr/acquisition-tax/
https://healthfortune.co.kr/annual-leave/
https://healthfortune.co.kr/rent-conversion/
https://healthfortune.co.kr/parental-leave-pay/
https://healthfortune.co.kr/car-tax/

확인 대상 URL(주요 계산기 — 신규 다음 처리):
https://healthfortune.co.kr/salary/
https://healthfortune.co.kr/year-end-tax/
https://healthfortune.co.kr/gift-tax/
https://healthfortune.co.kr/inheritance-tax/
https://healthfortune.co.kr/property-tax/
https://healthfortune.co.kr/jongbuse/
https://healthfortune.co.kr/dsr/
https://healthfortune.co.kr/jeonse-loan/
https://healthfortune.co.kr/4insure/
https://healthfortune.co.kr/health-insurance/
https://healthfortune.co.kr/unemployment/
https://healthfortune.co.kr/freelancer/
https://healthfortune.co.kr/parttime/
https://healthfortune.co.kr/severance/
https://healthfortune.co.kr/vat/

(더 많은 URL은 https://healthfortune.co.kr/sitemap.xml 에 전부 있어. 위 목록을
끝내고 여유가 되면 사이트맵의 /posts/ 글 URL도 같은 방식으로 확인해줘.)

[3단계 — 미등록 링크 수집 요청]
2단계에서 '미등록'으로 확인된 URL만, 서치어드바이저
'요청 > 웹 페이지 수집' 메뉴로 가서 URL 입력창에 하나씩 넣고 '확인'을 눌러
수집 요청해줘.
- 네이버는 하루 수집 요청 건수에 한도가 있어. 한도 초과 메시지가 뜨면 멈추고
  처리한 URL과 남은 URL을 알려줘.

[4단계 — 결과 보고]
표로 정리해줘:
| URL | 네이버 등록 여부(검색 확인) | 수집요청 제출 여부 |
마지막에 '미등록 → 이번에 수집요청한 개수'와 '한도로 남은 개수'를 요약해줘.

주의: 로그인·결제·개인정보 화면은 건드리지 마. 사이트 삭제·소유권 등
설정은 절대 변경하지 말고, 웹페이지 수집 요청만 해. 모르는 팝업은 멈추고 물어봐.
```

---

## 참고
- **가장 효과 큰 건 사이트맵 제출**입니다(한 번에 353개 URL 전달). 두 프롬프트 모두 1단계에 사이트맵 확인을 넣어 뒀습니다.
- 수동 색인/수집 요청은 **구글·네이버 모두 하루 한도**가 있어, 신규 계산기 6종 → 주요 계산기 → 글 순서로 우선순위를 뒀습니다.
- 사이트맵 주소: `https://healthfortune.co.kr/sitemap.xml`
