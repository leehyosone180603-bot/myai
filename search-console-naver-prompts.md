# 검색엔진 등록용 클로드 확장프로그램 프롬프트 (양 사이트)

대상 사이트
- **healthfortune.co.kr** (건강흐름) — 계산기·건강/세금 글. 사이트맵 약 353 URL
- **calcbox.kr** (알고살자) — 나이·날짜 계산 전문. 사이트맵 약 48 URL(그 외 페이지는 의도적으로 noindex·사이트맵 제외)

> 사용법: 크롬에서 **구글 서치콘솔 / 네이버 서치어드바이저에 두 사이트 모두 로그인·등록돼 있는지 먼저 확인**한 뒤,
> 아래 블록을 통째로 복사해 클로드 크롬 확장프로그램 대화창에 붙여넣으세요. 확장프로그램이 브라우저를 직접 조작합니다.
>
> ⚠️ calcbox.kr은 나이·날짜 전문 사이트로 **일부 페이지를 일부러 색인에서 뺐습니다**(사이트맵에 없는 URL은 등록하지 마세요). 사이트맵에 있는 URL만 등록하면 됩니다.

---

## ① 구글 서치콘솔 — 두 사이트 사이트맵 제출 + 신규 페이지 색인 요청

```
너는 구글 서치콘솔(Google Search Console)에서 내 두 사이트의 사이트맵을 제출하고,
신규 페이지를 색인 요청(Request Indexing)하는 작업을 해줘.

[사전 조건]
- https://search.google.com/search-console 에 로그인돼 있고, 두 속성이 모두 등록돼 있어:
  healthfortune.co.kr, calcbox.kr. 속성은 좌측 상단 드롭다운에서 전환해.

[A. healthfortune.co.kr]
1. 속성을 healthfortune.co.kr 로 선택해.
2. '색인 생성 > Sitemaps'에서 sitemap.xml 이 제출돼 있는지 확인하고, 없으면 'sitemap.xml' 제출 → 상태 '성공' 확인.
3. 상단 'URL 검사'에 아래 신규 계산기 6개를 하나씩 넣어 검사 → 'Google에 등록 안 됨'이거나 최신이 아니면 '색인 생성 요청':
   https://healthfortune.co.kr/capital-gains-tax/
   https://healthfortune.co.kr/acquisition-tax/
   https://healthfortune.co.kr/annual-leave/
   https://healthfortune.co.kr/rent-conversion/
   https://healthfortune.co.kr/parental-leave-pay/
   https://healthfortune.co.kr/car-tax/

[B. calcbox.kr]
4. 속성을 calcbox.kr 로 전환해.
5. 'Sitemaps'에서 sitemap.xml 제출 여부 확인, 없으면 sitemap.xml 제출 → 상태 '성공' 확인.
6. calcbox.kr은 사이트맵에 있는 URL만 다뤄. (사이트맵 밖 URL은 일부러 색인 제외했으니 건드리지 마.)
   사이트맵의 나이·날짜 핵심 페이지가 '등록 안 됨'이면 색인 요청:
   https://calcbox.kr/age/
   https://calcbox.kr/birth-year/
   https://calcbox.kr/business-days/
   https://calcbox.kr/military/

[할당량]
- 수동 색인 요청은 속성별 하루 한도(약 10여 건)가 있어. '할당량 초과'가 뜨면 멈추고 처리/남은 URL을 알려줘.
  나머지는 사이트맵으로 자연 색인되니 내일 이어서 하면 돼.

[결과 보고]
사이트별로 표로 정리해줘:
| 사이트 | URL | 검사 전 상태 | 색인요청 여부 |
그리고 각 사이트맵 제출 상태(성공/오류/발견 URL 수)도 한 줄씩.

주의: 로그인·결제·개인정보·속성 삭제/추가 설정은 건드리지 말고, 사이트맵 제출과 색인 요청만 해. 모르는 팝업은 멈추고 물어봐.
```

---

## ② 네이버 서치어드바이저 — 두 사이트 사이트맵 + 미등록 링크 수집 요청

```
너는 네이버 서치어드바이저(searchadvisor.naver.com)에서 내 두 사이트의 사이트맵을 제출하고,
아직 네이버에 등록(수집)되지 않은 링크를 찾아 웹페이지 수집 요청하는 작업을 해줘.

[사전 조건]
- https://searchadvisor.naver.com 웹마스터도구에 로그인돼 있고, 두 사이트가 등록돼 있어:
  healthfortune.co.kr, calcbox.kr.

[A. 사이트맵 제출(두 사이트)]
1. healthfortune.co.kr 선택 → '요청 > 사이트맵 제출'에서 sitemap.xml 제출 여부 확인, 없으면 제출.
2. calcbox.kr 선택 → 같은 방식으로 sitemap.xml 제출.

[B. 미등록 링크 찾기]
아래 URL 각각을 새 탭에서 https://search.naver.com/search.naver?query=site%3A<URL> 로 열어
결과에 페이지가 나오면 '등록됨', 안 나오면 '미등록'으로 기록해.

healthfortune.co.kr 신규 계산기(우선):
https://healthfortune.co.kr/capital-gains-tax/
https://healthfortune.co.kr/acquisition-tax/
https://healthfortune.co.kr/annual-leave/
https://healthfortune.co.kr/rent-conversion/
https://healthfortune.co.kr/parental-leave-pay/
https://healthfortune.co.kr/car-tax/

healthfortune.co.kr 주요 계산기(다음):
https://healthfortune.co.kr/salary/
https://healthfortune.co.kr/year-end-tax/
https://healthfortune.co.kr/gift-tax/
https://healthfortune.co.kr/property-tax/
https://healthfortune.co.kr/jongbuse/
https://healthfortune.co.kr/4insure/
https://healthfortune.co.kr/health-insurance/

calcbox.kr 나이·날짜 핵심:
https://calcbox.kr/age/
https://calcbox.kr/birth-year/
https://calcbox.kr/business-days/
https://calcbox.kr/military/

(더 많은 URL은 각 사이트 /sitemap.xml 에 있어. 위를 끝내고 여유가 되면 healthfortune.co.kr 사이트맵의
/posts/ 글도 같은 방식으로 확인해줘. calcbox.kr은 사이트맵에 있는 URL만 다뤄.)

[C. 수집 요청]
'미등록'으로 확인된 URL만, 해당 사이트를 선택한 상태에서 '요청 > 웹 페이지 수집'에 하나씩 넣고
'확인'을 눌러 수집 요청해. 하루 한도 초과 메시지가 뜨면 멈추고 처리/남은 URL을 알려줘.

[결과 보고]
사이트별 표로 정리:
| 사이트 | URL | 네이버 등록 여부 | 수집요청 여부 |
마지막에 '이번에 수집요청한 개수 / 한도로 남은 개수'를 요약해줘.

주의: 로그인·결제·개인정보 화면은 건드리지 말고, 사이트 삭제·소유권 설정은 바꾸지 마. 웹페이지 수집 요청만 해. 모르는 팝업은 멈추고 물어봐.
```

---

## 참고
- **사이트맵 제출이 가장 효과적**(한 번에 전체 URL 전달). 두 프롬프트 모두 사이트맵 제출을 먼저 넣었습니다.
- 사이트맵 주소: `https://healthfortune.co.kr/sitemap.xml` · `https://calcbox.kr/sitemap.xml`
- 수동 색인/수집은 **구글·네이버 모두 하루 한도**가 있어 신규 계산기 6종 → 주요 계산기 → 글 순으로 우선순위를 뒀습니다.
- **calcbox.kr은 나이·날짜 전문**으로 재편되어 급여·세금·사주 등 옛 페이지는 의도적으로 noindex·사이트맵 제외 상태입니다. 그 URL은 등록하지 마세요(사이트맵에 있는 것만).
- 네이버 재가공 카드뉴스(세금·부동산 6종 등)는 **네이버 블로그에 직접 게시**하는 이미지라 검색엔진 등록 대상 URL이 아닙니다.
