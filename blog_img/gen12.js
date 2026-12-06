const {page,sqbg,foot,writeSet}=require("./genlib.js");

// 난방비 절약
writeSet("2026-12-06_난방비절약",{
 thumb: sqbg("알고살자 · 생활","겨울 난방비<br><span class=\"y\">줄이는 법</span>","실내온도 <span style=\"color:#FFD400\">1~2도</span><br>낮추면 체감 절약"),
 info1: page(
  '<span class="eyebrow">생활 · 난방비</span>'+
  '<h1>온도부터 <span class="hl">한두 도</span></h1>'+
  '<div class="sub">작은 차이가 한 달 요금을 바꿔요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>핵심 습관</h3><ul><li>적정 실내온도 <b>18~20도</b> + 내복·수면양말</li><li>온도를 1~2도만 낮춰도 난방비 절감</li><li>외출 2시간 이내면 끄기보다 <b>외출(절약)모드</b></li></ul></div>'+
  '<div class="card"><h3>열 새는 곳 막기</h3><ul><li>창문 틈새 문풍지·에어캡(뽁뽁이)</li><li>두꺼운 커튼으로 밤 열손실 줄이기</li><li>안 쓰는 방은 문 닫고 난방 최소화</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>난방 방식·주택에 따라 효과는 달라요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 난방 효율</span>'+
  '<h1>효율 높이는 <span class="hl">작은 것</span></h1>'+
  '<div class="sub">같은 난방이어도 덜 새게 만들어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>보일러·바닥난방</h3><ul><li>가습으로 습도 40~60% 유지 → 체감온도↑</li><li>보일러 온수 온도는 적정하게</li><li>장판·러그로 바닥 냉기 차단</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>난방을 완전히 껐다 켜면 다시 데우는 에너지가 더 들 수 있어요. 집을 오래 비우지 않는다면 약하게 유지하는 편이 나을 때가 많습니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>관리비·전기요금은 고지서로 확인하세요.")
 )
});

// 결로·곰팡이
writeSet("2026-12-06_결로곰팡이",{
 thumb: sqbg("알고살자 · 생활","창문에 물방울<br><span class=\"y\">결로·곰팡이</span>","핵심은 <span style=\"color:#FFD400\">환기</span>와<br>습도 관리"),
 info1: page(
  '<span class="eyebrow">생활 · 결로</span>'+
  '<h1>결로는 <span class="hl">온도 차</span> 때문</h1>'+
  '<div class="sub">따뜻한 실내 습기가 찬 표면에 맺혀요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>왜 생기나</h3><ul><li>실내외 온도 차 + 높은 습도</li><li>창문·외벽·가구 뒤 등 찬 곳에 물방울</li><li>방치하면 곰팡이로 이어짐</li></ul></div>'+
  '<div class="card formula"><h3>줄이는 법</h3><ul><li>하루 2~3번 <b>짧게 환기</b></li><li>습도 <b>40~60%</b> 유지(빨래 실내건조 줄이기)</li><li>가구는 벽에서 살짝 띄우기</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>누수 등 구조 문제면 관리사무소에 문의하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 곰팡이 제거</span>'+
  '<h1>곰팡이 <span class="hl">안전하게</span> 제거</h1>'+
  '<div class="sub">보호구를 갖추고 환기하며 닦아요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>닦을 때</h3><ul><li>장갑·마스크 착용, 창문 열고 환기</li><li>곰팡이 전용 제거제 또는 희석 락스로 닦기</li><li>마른걸레로 물기 제거 후 건조</li></ul></div>'+
  '<div class="card warn"><h3>주의</h3><p>락스와 산성 세정제를 섞으면 유해가스가 나옵니다. 절대 섞지 말고 한 가지만 쓰세요. 넓게 반복되면 방수·단열 점검이 필요할 수 있어요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>호흡기 증상이 있으면 작업을 피하세요.")
 )
});

// 전기장판 안전
writeSet("2026-12-06_전기장판안전",{
 thumb: sqbg("알고살자 · 생활","따뜻한 전기장판<br><span class=\"y\">안전하게</span>","저온화상·화재<br><span style=\"color:#FFD400\">주의</span>"),
 info1: page(
  '<span class="eyebrow">생활 · 전기장판</span>'+
  '<h1>조심할 건 <span class="hl">저온화상</span></h1>'+
  '<div class="sub">뜨겁지 않아도 오래 닿으면 위험해요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>저온화상</h3><ul><li>40~50도 낮은 열이라도 장시간 접촉 시 화상</li><li>잘 때 고온으로 오래 켜두지 않기</li><li>얇은 이불·옷을 한 겹 깔고 사용</li></ul></div>'+
  '<div class="card formula"><h3>사용 수칙</h3><ul><li>외출·취침 시 <b>타이머</b> 활용</li><li>너무 높은 온도로 장시간 사용 금지</li><li>라텍스 매트리스 위 사용은 특히 주의(열 축적)</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>제품 사용설명서의 주의사항을 꼭 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 화재 예방</span>'+
  '<h1>화재 <span class="hl">예방</span>과 보관</h1>'+
  '<div class="sub">접힘·눌림이 고장·화재의 원인이에요.</div>'+
  '<div class="cards">'+
  '<div class="card warn"><h3>하지 말 것</h3><ul><li>장판을 <b>접거나 말아서</b> 켜두기(열선 손상)</li><li>무거운 물건으로 눌러 두기</li><li>젖은 상태로 사용·보관</li></ul></div>'+
  '<div class="card"><h3>보관</h3><ul><li>열선이 꺾이지 않게 둥글게 말아 보관</li><li>코드·열선 피복이 벗겨졌으면 사용 중단</li><li>오래된 제품은 무리해서 쓰지 않기</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>이상 발열·냄새가 나면 즉시 전원을 끄세요.")
 )
});

// 수도 동파 예방
writeSet("2026-12-06_수도동파",{
 thumb: sqbg("알고살자 · 생활","한파 오기 전<br><span class=\"y\">수도 동파 예방</span>","보온 ·<span style=\"color:#FFD400\">물 조금씩</span><br>틀어두기"),
 info1: page(
  '<span class="eyebrow">생활 · 동파 예방</span>'+
  '<h1>얼기 <span class="hl">전에</span> 대비</h1>'+
  '<div class="sub">한파 예보가 뜨면 미리 준비해요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>예방 수칙</h3><ul><li>노출된 수도관·계량기 <b>보온재</b>로 감싸기</li><li>한파 땐 수도꼭지를 <b>가늘게 틀어</b> 물 흐르게</li><li>장기 외출 시 난방 약하게 유지</li></ul></div>'+
  '<div class="card"><h3>특히 취약한 곳</h3><ul><li>외벽 쪽·북향 화장실, 보일러실</li><li>오래된 단독주택·상가</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>지역·주택 구조에 따라 대비가 달라요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 동파 대처</span>'+
  '<h1>얼었을 땐 <span class="hl">천천히</span></h1>'+
  '<div class="sub">급하게 녹이면 배관이 터질 수 있어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>녹이는 법</h3><ul><li>헤어드라이어·미지근한 물수건으로 서서히</li><li>토치·끓는 물 등 급가열은 금지(파손 위험)</li><li>계량기가 얼면 수도 관할기관에 문의</li></ul></div>'+
  '<div class="card warn"><h3>터졌다면</h3><p>배관이 터졌으면 집 안 수도 밸브(메인)를 잠그고 전문가·관리사무소에 연락하세요. 누수가 번지기 전에 차단이 우선입니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>안전이 우선, 무리한 작업은 피하세요.")
 )
});

// 가습기
writeSet("2026-12-06_가습기",{
 thumb: sqbg("알고살자 · 생활","건조한 겨울<br><span class=\"y\">가습기</span>","적정 습도 <span style=\"color:#FFD400\">40~60%</span><br>매일 세척이 핵심"),
 info1: page(
  '<span class="eyebrow">생활 · 가습기</span>'+
  '<h1>적정 습도 <span class="hl">40~60%</span></h1>'+
  '<div class="sub">너무 낮아도, 높아도 좋지 않아요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>습도 관리</h3><ul><li>40% 미만: 목·피부 건조, 정전기↑</li><li>60% 초과: 결로·곰팡이·집먼지진드기↑</li><li>습도계로 확인하며 사용</li></ul></div>'+
  '<div class="card"><h3>종류</h3><ul><li>초음파식: 물 입자를 뿜음(세척 특히 중요)</li><li>가열식: 끓여서 분무(화상 주의)</li><li>자연기화식: 필터로 자연 증발</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>제품별 관리법은 설명서를 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 위생 관리</span>'+
  '<h1>관리 안 하면 <span class="hl">역효과</span></h1>'+
  '<div class="sub">물통 세균이 그대로 분무될 수 있어요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>세척 수칙</h3><ul><li>물은 <b>매일</b> 갈고 물통을 헹구기</li><li>며칠에 한 번 구석구석 세척·건조</li><li>수돗물·정수 사용(가습기 살균제는 쓰지 않기)</li></ul></div>'+
  '<div class="card gray"><h3>놓을 위치</h3><p>사람 얼굴에 직접 쏘지 말고, 바닥에서 조금 높여 공기 중에 퍼지게 두세요. 전자제품 가까이는 피합니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>호흡기 증상이 지속되면 사용을 멈추고 환기하세요.")
 )
});

// 보일러 관리
writeSet("2026-12-06_보일러관리",{
 thumb: sqbg("알고살자 · 생활","겨울 보일러<br><span class=\"y\">관리·절약</span>","외출모드 ·<span style=\"color:#FFD400\">동파방지</span><br>기능 활용"),
 info1: page(
  '<span class="eyebrow">생활 · 보일러</span>'+
  '<h1>모드부터 <span class="hl">알고 쓰기</span></h1>'+
  '<div class="sub">상황에 맞는 모드가 절약의 시작이에요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>자주 쓰는 모드</h3><ul><li><b>실내(온도)모드</b>: 설정 온도로 공기 데움</li><li><b>온돌(난방수)모드</b>: 바닥 난방수 온도 기준</li><li><b>외출모드</b>: 최소 난방으로 동파만 방지</li></ul></div>'+
  '<div class="card formula"><h3>절약 팁</h3><ul><li>잠깐 외출이면 끄지 말고 외출모드</li><li>온수 온도는 적정하게(너무 높이지 않기)</li><li>가습·커튼으로 체감온도 높이기</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>제품별 조작은 보일러 설명서를 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 동파·점검</span>'+
  '<h1>겨울 <span class="hl">동파 방지</span></h1>'+
  '<div class="sub">장기 외출 때 특히 신경 써요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>장기 외출 시</h3><ul><li>전원을 끄지 말고 <b>외출(동파방지)모드</b></li><li>보일러실·배관 보온 확인</li><li>가스·전기는 안전수칙대로</li></ul></div>'+
  '<div class="card gray"><h3>정기 점검</h3><p>연소 중 이상한 소리·냄새, 온수가 안 나오면 무리해서 쓰지 말고 점검을 받으세요. 환기구가 막히지 않았는지도 확인하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>가스 냄새가 나면 환기 후 즉시 안전조치·신고하세요.")
 )
});
