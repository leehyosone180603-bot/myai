const {page,sqbg,foot,writeSet}=require("./genlib.js");

// 신용점수
writeSet("2026-12-06_신용점수",{
 thumb: sqbg("알고살자 · 생활","대출·카드의 기준<br><span class=\"y\">신용점수</span>","연체 없이 ·<span style=\"color:#FFD400\">꾸준히</span><br>가 핵심"),
 info1: page(
  '<span class="eyebrow">생활 · 신용점수</span>'+
  '<h1>신용점수는 <span class="hl">습관</span></h1>'+
  '<div class="sub">단기간보다 꾸준함이 쌓여요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>올리는 기본</h3><ul><li><b>연체 안 하기</b>(가장 큰 영향)</li><li>카드 한도 대비 사용액 낮게 유지</li><li>오래된 카드·계좌 유지(신용 이력)</li></ul></div>'+
  '<div class="card"><h3>가점 받는 법</h3><ul><li>통신비·공과금 성실납부 실적 제출</li><li>국민연금·건강보험 납부 내역 활용</li><li>평가사(KCB·NICE) 앱에서 직접 등록</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>평가 기준·반영은 신용평가사마다 다를 수 있어요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 신용 관리</span>'+
  '<h1>점수 <span class="hl">깎이는</span> 습관</h1>'+
  '<div class="sub">무심코 하는 행동이 영향을 줘요.</div>'+
  '<div class="cards">'+
  '<div class="card warn"><h3>조심할 것</h3><ul><li>소액이라도 연체(통신·카드 포함)</li><li>단기간 여러 곳에 대출·카드 신청</li><li>현금서비스·리볼빙 과다 사용</li></ul></div>'+
  '<div class="card gray"><h3>오해</h3><p>신용점수 \'조회\'만으로는 점수가 떨어지지 않습니다(본인 조회는 영향 없음). 무료 조회로 내 점수를 주기적으로 확인하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>정확한 점수·내역은 신용평가사에서 확인하세요.")
 )
});

// 중고거래 사기 예방
writeSet("2026-12-06_중고거래사기",{
 thumb: sqbg("알고살자 · 생활","중고거래<br><span class=\"y\">사기 예방</span>","직거래 ·<span style=\"color:#FFD400\">안전결제</span><br>·조회가 기본"),
 info1: page(
  '<span class="eyebrow">생활 · 중고거래</span>'+
  '<h1>거래 전 <span class="hl">확인</span>부터</h1>'+
  '<div class="sub">조금만 챙기면 사기를 피할 수 있어요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>기본 수칙</h3><ul><li>가능하면 <b>직거래</b>(사람 많은 공공장소·낮)</li><li>택배거래는 <b>안전결제</b> 이용</li><li>계좌·연락처를 <b>사기 조회</b>로 확인</li></ul></div>'+
  '<div class="card warn"><h3>이러면 의심</h3><ul><li>시세보다 지나치게 싼 매물</li><li>선입금만 고집, 안전결제 거부</li><li>개인 메신저로 유도, 링크 클릭 요구</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>사기 의심 시 경찰(112)·사이버수사에 신고하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 안전 거래</span>'+
  '<h1>안전하게 <span class="hl">거래</span>하기</h1>'+
  '<div class="sub">증거를 남기고 급하게 결정하지 마세요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>실천 팁</h3><ul><li>대화·입금 내역 캡처로 증거 남기기</li><li>직거래 시 물건 상태를 직접 확인</li><li>\'지금 안 사면 끝\' 재촉엔 한 박자 멈추기</li></ul></div>'+
  '<div class="card gray"><h3>피해를 당했다면</h3><p>즉시 거래를 중단하고 입금 은행에 지급정지를 요청한 뒤, 경찰(사이버범죄 신고)에 접수하세요. 빠를수록 회수 가능성이 올라갑니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>사기 의심 계좌·번호는 조회 서비스로 확인하세요.")
 )
});

// 통장 쪼개기
writeSet("2026-12-06_통장쪼개기",{
 thumb: sqbg("알고살자 · 생활","돈이 안 모인다면<br><span class=\"y\">통장 쪼개기</span>","급여·고정비·저축<br><span style=\"color:#FFD400\">·비상금</span>으로"),
 info1: page(
  '<span class="eyebrow">생활 · 돈 관리</span>'+
  '<h1>통장을 <span class="hl">역할별</span>로</h1>'+
  '<div class="sub">돈의 흐름을 눈에 보이게 나눠요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>4개로 나누기</h3><ul><li><b>급여통장</b> — 들어오는 돈</li><li><b>고정비통장</b> — 월세·공과금·구독</li><li><b>저축통장</b> — 먼저 떼어 저축</li><li><b>생활비통장</b> — 남은 돈으로 소비</li></ul></div>'+
  '<div class="card"><h3>핵심 원칙</h3><ul><li>월급날 <b>자동이체</b>로 저축 먼저</li><li>생활비는 쓰는 만큼만 체크카드로</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>본인 수입·지출 구조에 맞게 조정하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 저축 습관</span>'+
  '<h1>\'남으면 저축\'은 <span class="hl">안 된다</span></h1>'+
  '<div class="sub">쓰고 남기면 거의 안 남아요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>선저축 습관</h3><ul><li>월급날 바로 저축분 자동이체</li><li>목표별 통장(여행·비상금) 따로</li><li>자투리 저축(잔돈 모으기) 앱 활용</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>고금리 특판·파킹통장 등 금리를 비교해 저축통장을 고르면 같은 돈도 조금 더 모을 수 있어요. 수수료·우대조건을 함께 보세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>상품 금리·조건은 금융사별로 확인하세요.")
 )
});

// 카드 포인트·혜택
writeSet("2026-12-06_카드혜택",{
 thumb: sqbg("알고살자 · 생활","쌓인 포인트<br><span class=\"y\">그냥 두지 마세요</span>","소멸 전 ·<span style=\"color:#FFD400\">혜택</span><br>챙기기"),
 info1: page(
  '<span class="eyebrow">생활 · 카드 혜택</span>'+
  '<h1>포인트도 <span class="hl">돈</span>이다</h1>'+
  '<div class="sub">쌓아만 두면 사라질 수 있어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>포인트 활용</h3><ul><li>카드 포인트는 <b>유효기간</b>이 있음(대개 5년)</li><li>현금화·결제·세금 납부 등으로 사용</li><li>여러 카드 포인트를 한 번에 조회</li></ul></div>'+
  '<div class="card formula"><h3>혜택 챙기기</h3><ul><li>전월 실적 조건·할인 한도 확인</li><li>내 소비처(교통·통신·마트)에 맞는 카드</li><li>연회비 대비 혜택이 큰지 계산</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>포인트·혜택 조건은 카드사별로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 현명한 사용</span>'+
  '<h1>카드, <span class="hl">실속</span> 있게</h1>'+
  '<div class="sub">혜택보다 과소비가 크면 손해예요.</div>'+
  '<div class="cards">'+
  '<div class="card warn"><h3>주의</h3><ul><li>실적 채우려 불필요한 소비</li><li>리볼빙·할부 수수료 간과</li><li>안 쓰는 카드 연회비 방치</li></ul></div>'+
  '<div class="card gray"><h3>팁</h3><p>카드는 2~3장으로 압축해 혜택을 몰아주면 관리가 쉬워요. 안 쓰는 자동결제·구독도 이참에 정리해 보세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>연회비·수수료는 약관으로 확인하세요.")
 )
});

// 비상금
writeSet("2026-12-06_비상금",{
 thumb: sqbg("알고살자 · 생활","갑작스러운 지출 대비<br><span class=\"y\">비상금</span>","생활비 <span style=\"color:#FFD400\">3~6개월</span><br>치가 기준"),
 info1: page(
  '<span class="eyebrow">생활 · 비상금</span>'+
  '<h1>얼마를 <span class="hl">모을까</span></h1>'+
  '<div class="sub">예상 못 한 일에 흔들리지 않게요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>목표 금액</h3><ul><li>보통 <b>월 생활비의 3~6개월치</b></li><li>소득이 불안정하면 더 넉넉히</li><li>작게라도 \'비상금 0원\' 탈출부터</li></ul></div>'+
  '<div class="card"><h3>어디에 둘까</h3><ul><li>바로 꺼낼 수 있는 <b>파킹통장·CMA</b></li><li>투자·묶이는 상품과는 분리</li><li>생활비 통장과도 섞지 않기</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>상품 금리·조건은 금융사별로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 모으는 법</span>'+
  '<h1>비상금 <span class="hl">만드는</span> 법</h1>'+
  '<div class="sub">큰 금액을 한 번에 말고 꾸준히요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>실천</h3><ul><li>월급날 소액 자동이체로 \'비상금 통장\'</li><li>보너스·환급금은 비상금 우선</li><li>목표 채우면 그 다음은 투자·저축으로</li></ul></div>'+
  '<div class="card gray"><h3>원칙</h3><p>비상금은 \'진짜 비상\'에만 씁니다. 쇼핑·여행은 별도 통장으로. 쓰면 다시 채워 넣는 습관이 중요해요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>본인 상황에 맞게 금액을 정하세요.")
 )
});

// 가계부
writeSet("2026-12-06_가계부",{
 thumb: sqbg("알고살자 · 생활","돈이 어디로?<br><span class=\"y\">가계부 쓰기</span>","기록만 해도<br><span style=\"color:#FFD400\">새는 돈</span>이 보여요"),
 info1: page(
  '<span class="eyebrow">생활 · 가계부</span>'+
  '<h1>가계부의 <span class="hl">힘</span></h1>'+
  '<div class="sub">적는 것만으로 소비가 줄어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>왜 써야 하나</h3><ul><li>어디서 새는지 \'고정비·변동비\'가 보임</li><li>충동구매·구독료 중복이 드러남</li><li>예산을 세우고 지킬 기준이 생김</li></ul></div>'+
  '<div class="card formula"><h3>쉽게 시작</h3><ul><li>가계부 앱으로 카드·계좌 자동 연동</li><li>카테고리는 <b>5~6개로 단순하게</b></li><li>매일 1분, 주 1회 결산</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활 · 정보 제공 목적<br>앱 연동 시 보안·권한을 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">생활 · 지출 점검</span>'+
  '<h1>새는 돈 <span class="hl">찾아내기</span></h1>'+
  '<div class="sub">한 달에 한 번 소비를 점검해요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>점검 포인트</h3><ul><li>안 쓰는 구독·멤버십 해지</li><li>자주 사는 \'작은 지출\' 합계 확인(커피 등)</li><li>고정비(통신·보험) 적정한지 재검토</li></ul></div>'+
  '<div class="card gray"><h3>습관으로</h3><p>완벽하게 쓰려다 포기하기 쉬워요. \'대충이라도 꾸준히\'가 정답입니다. 3개월만 이어가도 소비 패턴이 보입니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 생활<br>지출 구조는 가계부·앱으로 꾸준히 확인하세요.")
 )
});
