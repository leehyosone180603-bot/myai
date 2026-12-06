const {page,sqbg,foot,writeSet}=require("./genlib.js");

// 냉장고 정리·보관
writeSet("2026-12-06_냉장고정리",{
 thumb: sqbg("알고살자 · 생활","제대로 넣어야<br><span class=\"y\">오래 신선</span>","냉장 <span style=\"color:#FFD400\">0~5도</span><br>냉동 −18도"),
 info1: page(
  '<span class="eyebrow">생활 · 냉장고 정리</span>'+
  '<h1>칸마다 <span class="hl">적정 자리</span></h1>'+
  '<div class="sub">위치만 바꿔도 보관이 오래가요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>위치</th><th>보관</th></tr>'+
  '<tr class="hlrow"><td>문쪽(온도 변화 큼)</td><td>음료·소스·장류</td></tr>'+
  '<tr><td>위칸</td><td>남은 음식·유제품</td></tr>'+
  '<tr><td>아래칸</td><td>육류·생선(가장 차가움)</td></tr>'+
  '<tr><td>야채칸</td><td>채소·과일</td></tr></table></div>'+
  '<div class="card"><h3>기본 온도</h3><ul><li>냉장 <b>0~5도</b>, 냉동 <b>−18도</b> 이하</li><li>문을 자주 오래 열지 않기</li><li>꽉 채우면 냉기 순환이 나빠짐(냉동은 반대로 채우면 유리)</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>식품별 보관법은 포장 표기를 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 음식 보관</span>'+
  '<h1>신선하게 <span class="hl">오래</span></h1>'+
  '<div class="sub">작은 습관이 음식물 쓰레기를 줄여요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>보관 팁</h3><ul><li>뜨거운 음식은 식혀서 밀폐용기에</li><li>채소는 물기 제거 후 보관</li><li>냉동은 소분해 날짜 적어두기</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>한 번 녹인 식품을 다시 얼리면 맛·안전성이 떨어질 수 있어요. 냉동은 \'먹을 만큼 소분\'이 기본입니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>냄새·변색·이상이 있으면 섭취하지 마세요.")
 )
});

// 세탁·얼룩 제거
writeSet("2026-12-06_세탁얼룩",{
 thumb: sqbg("알고살자 · 생활","얼룩, 종류별로<br><span class=\"y\">다르게</span>","빨리 ·<span style=\"color:#FFD400\">찬물 먼저</span><br>가 기본"),
 info1: page(
  '<span class="eyebrow">생활 · 얼룩 제거</span>'+
  '<h1>얼룩은 <span class="hl">빨리·찬물</span></h1>'+
  '<div class="sub">굳기 전에, 뜨거운 물은 나중에.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>얼룩</th><th>기본 대처</th></tr>'+
  '<tr class="hlrow"><td>커피·과일</td><td>찬물로 빨리 헹굼</td></tr>'+
  '<tr><td>기름·화장품</td><td>주방세제로 문질러 흡수</td></tr>'+
  '<tr><td>혈액·우유</td><td>찬물(뜨거운 물은 굳음)</td></tr>'+
  '<tr><td>김치·카레</td><td>세제 후 햇볕 건조도 도움</td></tr></table></div>'+
  '<div class="card warn"><h3>주의</h3><ul><li>문지르기보다 <b>두드려</b> 흡수시키기</li><li>단백질 얼룩(피·우유)에 뜨거운 물 금지</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>소재·라벨의 세탁 표시를 먼저 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 세탁 요령</span>'+
  '<h1>옷감 <span class="hl">상하지 않게</span></h1>'+
  '<div class="sub">물 온도와 분류가 핵심이에요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>기본 수칙</h3><ul><li>흰옷·색옷·수건 분리 세탁</li><li>물 온도는 라벨 표시대로(대개 미온수~찬물)</li><li>세제 과다 투입은 오히려 잔여물</li></ul></div>'+
  '<div class="card gray"><h3>표백·건조</h3><p>염소표백은 흰 면 위주로, 색옷은 산소계 표백제가 안전합니다. 울·실크 등 민감 소재는 손세탁·드라이를 확인하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>소재별 세탁법은 제품 라벨을 따르세요.")
 )
});

// 전기요금 절약
writeSet("2026-12-06_전기요금절약",{
 thumb: sqbg("알고살자 · 생활","많이 쓸수록 비싸다<br><span class=\"y\">전기요금 누진</span>","구간 <span style=\"color:#FFD400\">넘기 전</span><br>절약이 핵심"),
 info1: page(
  '<span class="eyebrow">생활 · 전기요금</span>'+
  '<h1>주택용은 <span class="hl">누진제</span></h1>'+
  '<div class="sub">쓴 만큼이 아니라 구간마다 단가가 올라요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>누진 구조</h3><ul><li>주택용 저압은 보통 <b>3단계 누진</b></li><li>사용량이 많아질수록 kWh당 단가↑</li><li>여름(7~8월)엔 구간을 넓혀주는 완화가 적용되기도</li></ul></div>'+
  '<div class="card"><h3>기본 절약</h3><ul><li>안 쓰는 플러그·멀티탭 끄기(대기전력)</li><li>냉난방 적정 온도, 필터 청소로 효율↑</li><li>LED 교체·고효율 가전</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>요금·구간은 한전 고지서·요금표로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 대기전력</span>'+
  '<h1>몰래 새는 <span class="hl">대기전력</span></h1>'+
  '<div class="sub">꺼둔 것 같아도 조금씩 써요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>대기전력 큰 가전</h3><ul><li>셋톱박스·TV·전자레인지·충전기</li><li>안 쓸 땐 멀티탭 스위치로 차단</li><li>장기 외출 시 불필요한 플러그 뽑기</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>냉장고처럼 상시 켜야 하는 가전은 빼지 마세요. 코드를 자주 꽂았다 빼면 안 되는 기기도 있으니 설명서를 확인하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>전기요금은 한전 고지서로 확인하세요.")
 )
});

// 환기·미세먼지
writeSet("2026-12-06_환기미세먼지",{
 thumb: sqbg("알고살자 · 생활","집 안 공기<br><span class=\"y\">환기 요령</span>","미세먼지 날엔<br><span style=\"color:#FFD400\">짧게·시간대</span>"),
 info1: page(
  '<span class="eyebrow">생활 · 환기</span>'+
  '<h1>환기는 <span class="hl">짧게 자주</span></h1>'+
  '<div class="sub">하루 몇 번 공기를 바꿔줘요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>기본 요령</h3><ul><li>하루 2~3회, 한 번에 5~10분 맞통풍</li><li>요리·청소 후엔 꼭 환기(실내 오염↑)</li><li>창을 양쪽으로 열어 바람길 만들기</li></ul></div>'+
  '<div class="card"><h3>실내 공기 나쁠 때</h3><ul><li>가스레인지 사용 시 후드 켜기</li><li>식물·젖은 빨래는 습도 관리와 함께</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>미세먼지 수치는 기상·대기 정보로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 미세먼지</span>'+
  '<h1>미세먼지 <span class="hl">나쁜 날</span>엔</h1>'+
  '<div class="sub">무조건 안 열기보다 요령 있게.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>이렇게</h3><ul><li>농도 비교적 낮은 시간대에 <b>짧게</b> 환기</li><li>공기청정기 사용, 필터 주기적 교체</li><li>물걸레 청소로 바닥 먼지 줄이기</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>요리 등 실내 오염원이 생기면 바깥이 나빠도 잠깐 환기가 필요할 수 있어요. 완전히 막기보다 \'짧게\'가 요령입니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>호흡기 질환이 있으면 외출·환기에 더 유의하세요.")
 )
});

// 냄새 제거
writeSet("2026-12-06_냄새제거",{
 thumb: sqbg("알고살자 · 생활","집 안 냄새<br><span class=\"y\">원인부터</span>","환기 + <span style=\"color:#FFD400\">원인 제거</span><br>가 먼저"),
 info1: page(
  '<span class="eyebrow">생활 · 냄새 제거</span>'+
  '<h1>향수보다 <span class="hl">원인 제거</span></h1>'+
  '<div class="sub">덮기보다 없애는 게 먼저예요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>자주 생기는 곳</h3><ul><li>음식물 쓰레기·싱크대 배수구</li><li>신발장·화장실·세탁조</li><li>습기 찬 곳의 곰팡이 냄새</li></ul></div>'+
  '<div class="card formula"><h3>기본 해결</h3><ul><li>원인 치우고 <b>환기</b></li><li>배수구는 베이킹소다+식초로 청소 후 물</li><li>신발장·냉장고엔 숯·베이킹소다로 흡착</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>원인이 안 잡히면 누수·곰팡이를 점검하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 공간별 냄새</span>'+
  '<h1>공간별 <span class="hl">빠른 대처</span></h1>'+
  '<div class="sub">자리마다 방법이 조금 달라요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>공간별</h3><ul><li>화장실: 환기팬·배수구 트랩 물 채우기</li><li>세탁조: 전용 세정제로 통세척(월 1회)</li><li>냉장고: 상한 음식 제거 + 베이킹소다</li></ul></div>'+
  '<div class="card warn"><h3>주의</h3><p>서로 다른 세정제(특히 락스와 산성)를 섞지 마세요. 유해가스가 생길 수 있어요. 환기하며 한 가지씩 사용하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>지속되는 악취는 배관·누수 문제일 수 있어요.")
 )
});

// 분리수거
writeSet("2026-12-06_분리수거",{
 thumb: sqbg("알고살자 · 생활","헷갈리는<br><span class=\"y\">분리배출</span>","비우고 ·<span style=\"color:#FFD400\">헹구고</span>·<br>섞지 않기"),
 info1: page(
  '<span class="eyebrow">생활 · 분리배출</span>'+
  '<h1>기본은 <span class="hl">비·헹·분</span></h1>'+
  '<div class="sub">비우고, 헹구고, 분리하고.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>4원칙</h3><ul><li><b>비운다</b> — 내용물을 비우기</li><li><b>헹군다</b> — 이물질을 헹구기</li><li><b>분리한다</b> — 라벨·뚜껑 등 재질 분리</li><li><b>섞지 않는다</b> — 종류별로 모아 배출</li></ul></div>'+
  '<div class="card"><h3>자주 헷갈리는 것</h3><ul><li>오염된 종이·기름 묻은 종이 → 일반쓰레기</li><li>깨진 유리·도자기 → 일반(신문지에 싸서)</li><li>영수증(감열지) → 일반쓰레기</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>지자체·아파트 기준이 다를 수 있어 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 품목별</span>'+
  '<h1>품목별 <span class="hl">배출 요령</span></h1>'+
  '<div class="sub">조금만 알면 헷갈림이 줄어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>품목별</h3><ul><li>페트병: 라벨 떼고 압착, 뚜껑 분리</li><li>스티로폼: 이물질 제거, 깨끗한 것만</li><li>건전지·형광등·폐의약품: <b>전용 수거함</b></li><li>비닐: 깨끗하면 비닐류로</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>음식물 쓰레기와 일반 쓰레기 구분도 중요합니다. 뼈·조개껍데기·과일 씨 등은 일반쓰레기인 경우가 많아요(지자체 기준 확인).</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>세부 기준은 거주지 분리배출 안내를 따르세요.")
 )
});
