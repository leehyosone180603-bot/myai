const {page,sqbg,foot,writeSet}=require("./genlib.js");

// 상속세
writeSet("2026-12-06_상속세",{
 thumb: sqbg("알고살자 · 상속세금","재산을 물려받을 때<br><span class=\"y\">상속세</span>","일괄공제 <span style=\"color:#FFD400\">5억</span><br>배우자 있으면 최소 10억"),
 info1: page(
  '<span class="eyebrow">상속세금 · 공제</span>'+
  '<h1>상속세는 <span class="hl">공제</span>가 크다</h1>'+
  '<div class="sub">공제를 빼면 상당수는 세금이 0이 되기도 해요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>기본 공제</h3><ul><li><b>일괄공제 5억</b> (기초공제 2억+인적공제 합계와 비교해 큰 쪽)</li><li>배우자상속공제 <b>최소 5억</b>(최대 30억)</li><li>배우자+자녀면 합쳐 약 <b>10억</b>까지 과세표준↓</li></ul></div>'+
  '<div class="card"><h3>그 밖의 공제</h3><ul><li>금융재산 상속공제(순금융재산의 20%, 한도 2억)</li><li>동거주택 상속공제 등</li><li>신고기한: 사망일이 속한 달의 말일부터 <b>6개월</b></li></ul></div>'+
  '</div>'+
  foot("출처 : 상증세법 §19·§21 · 정보 제공 목적<br>개편안(일괄 10억 등)은 현행 아님, 확인 필요.")
 ),
 info2: page(
  '<span class="eyebrow">상속세금 · 세율</span>'+
  '<h1>상속세 <span class="hl">세율</span> 10~50%</h1>'+
  '<div class="sub">증여세와 같은 누진세율표를 써요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>과세표준</th><th>세율</th></tr>'+
  '<tr class="hlrow"><td>1억 이하</td><td>10%</td></tr>'+
  '<tr><td>5억 이하</td><td>20%</td></tr>'+
  '<tr><td>10억 이하</td><td>30%</td></tr>'+
  '<tr><td>30억 이하</td><td>40%</td></tr>'+
  '<tr><td>30억 초과</td><td>50%</td></tr></table></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>과세표준은 상속재산에서 공제·채무를 뺀 금액입니다. 사전증여(10년 내)도 합산되니, 정확한 세액은 세무사·홈택스로 확인하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 상속세금<br>상속세 계산기로 공제를 넣어 추정해 보세요.")
 )
});

// 연봉 실수령액
writeSet("2026-12-06_연봉실수령",{
 thumb: sqbg("알고살자 · 급여","세전 연봉에서<br><span class=\"y\">실수령액</span>","4대보험·소득세 떼면<br><span style=\"color:#FFD400\">얼마가 통장에</span>"),
 info1: page(
  '<span class="eyebrow">급여 · 실수령액</span>'+
  '<h1>월급에서 <span class="hl">빠지는 것</span></h1>'+
  '<div class="sub">세전 급여에서 공제를 빼면 실수령액이 돼요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>공제 항목</th><th>근로자 요율</th></tr>'+
  '<tr class="hlrow"><td>국민연금</td><td>4.75%</td></tr>'+
  '<tr><td>건강보험</td><td>3.595%</td></tr>'+
  '<tr><td>장기요양</td><td>건보료의 약 13.14%</td></tr>'+
  '<tr><td>고용보험</td><td>0.9%</td></tr>'+
  '<tr><td>소득세·지방세</td><td>간이세액표</td></tr></table></div>'+
  '<div class="card"><h3>비과세는 공제 기준에서 제외</h3><ul><li>식대(월 20만원 한도) 등 비과세는 보험료·세금 기준에서 빠짐</li><li>그래서 같은 연봉이라도 비과세가 크면 실수령↑</li></ul></div>'+
  '</div>'+
  foot("출처 : 국민연금·건강보험공단 2026 · 정보 제공 목적<br>실제 공제는 급여명세서로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">급여 · 연말정산</span>'+
  '<h1>매월 뗀 세금은 <span class="hl">정산</span>된다</h1>'+
  '<div class="sub">월급의 소득세는 미리 떼고 2월에 맞춰요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>실수령액 공식</h3><ul><li>월 실수령 = 세전급여 − 4대보험(근로자) − 소득세 − 지방소득세</li><li>국민연금 상·하한(2026.7~ 659만/41만) 적용</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>매월 떼는 소득세(간이세액표)와 1년 실제 세금(연말정산)은 달라, 2월 연말정산에서 더 내거나 돌려받습니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 급여<br>연봉 실수령액 계산기로 월 실수령을 확인하세요.")
 )
});

// 프리랜서 세금
writeSet("2026-12-06_프리랜서세금",{
 thumb: sqbg("알고살자 · 세금","프리랜서·알바 3.3%<br><span class=\"y\">원천징수</span>","떼인 세금, 5월에<br><span style=\"color:#FFD400\">돌려받을 수도</span>"),
 info1: page(
  '<span class="eyebrow">세금 · 프리랜서 3.3%</span>'+
  '<h1>3.3%는 <span class="hl">미리 뗀 세금</span></h1>'+
  '<div class="sub">최종 세금이 아니라 선납이에요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>3.3%의 정체</h3><ul><li>소득세 <b>3%</b> + 지방소득세 <b>0.3%</b></li><li>사업소득으로 원천징수(지급자가 떼고 지급)</li><li>지급액 100만원이면 3.3만원 떼고 96.7만원 수령</li></ul></div>'+
  '<div class="card"><h3>4대보험 근로자와 다른 점</h3><ul><li>회사가 반 내주는 4대보험 대신 3.3%만 원천징수</li><li>국민연금·건강보험은 지역가입자로 별도 납부</li></ul></div>'+
  '</div>'+
  foot("출처 : 소득세법 원천징수 · 정보 제공 목적<br>정확한 세액은 홈택스로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">세금 · 종합소득세</span>'+
  '<h1>5월 <span class="hl">종합소득세</span> 신고</h1>'+
  '<div class="sub">1년 소득을 모아 실제 세금을 정합니다.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>왜 환급이 생기나</h3><ul><li>3.3%는 경비·공제를 반영하지 않은 선납</li><li>소득이 적거나 경비가 많으면 <b>돌려받는</b> 경우가 많음</li><li>5월 종합소득세 신고로 정산</li></ul></div>'+
  '<div class="card gray"><h3>챙길 것</h3><p>사업 관련 경비 영수증, 노란우산공제·연금 등 공제 자료를 모아두면 환급에 유리합니다. 소득이 크면 오히려 더 낼 수도 있어요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 세금<br>프리랜서 세금 계산기로 실수령·예상세액을 확인하세요.")
 )
});

// 퇴직금
writeSet("2026-12-06_퇴직금",{
 thumb: sqbg("알고살자 · 급여","1년 이상 일했다면<br><span class=\"y\">퇴직금</span>","평균임금 ×30일<br><span style=\"color:#FFD400\">×(재직일÷365)</span>"),
 info1: page(
  '<span class="eyebrow">급여 · 퇴직금</span>'+
  '<h1>퇴직금 <span class="hl">계산 공식</span></h1>'+
  '<div class="sub">1년 이상 계속 근무하면 발생해요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>공식</h3><ul><li>퇴직금 = <b>1일 평균임금 × 30 × (재직일수 ÷ 365)</b></li><li>1일 평균임금 = 퇴직 전 3개월 임금 ÷ 그 기간 일수</li><li>상여·연차수당도 평균임금에 일부 반영</li></ul></div>'+
  '<div class="card"><h3>대상</h3><ul><li>계속근로 <b>1년 이상</b>, 주 15시간 이상</li><li>정규·계약·아르바이트 구분 없이 요건 충족 시 발생</li></ul></div>'+
  '</div>'+
  foot("출처 : 근로자퇴직급여보장법 · 정보 제공 목적<br>실제 금액은 사업장·노무사로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">급여 · 퇴직연금</span>'+
  '<h1>DB·DC <span class="hl">퇴직연금</span></h1>'+
  '<div class="sub">회사가 어떤 제도를 쓰는지에 따라 달라요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>제도 차이</h3><ul><li><b>DB형</b>: 퇴직 직전 평균임금 기준(위 공식과 유사)</li><li><b>DC형</b>: 매년 회사가 적립, 운용 성과에 따라 변동</li></ul></div>'+
  '<div class="card gray"><h3>퇴직소득세</h3><p>퇴직금에도 세금이 있지만 근속연수공제 등으로 부담이 크지 않은 편입니다. IRP로 받으면 세금 이연 효과가 있어요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 급여<br>퇴직금 계산기로 예상 금액을 확인하세요.")
 )
});

// DSR
writeSet("2026-12-06_DSR",{
 thumb: sqbg("알고살자 · 금융","대출 한도 가르는<br><span class=\"y\">DSR</span>","연소득 대비 원리금<br><span style=\"color:#FFD400\">보통 40% 한도</span>"),
 info1: page(
  '<span class="eyebrow">금융 · DSR</span>'+
  '<h1>DSR이 <span class="hl">한도</span>를 정한다</h1>'+
  '<div class="sub">내 연소득 대비 빚 갚는 비율이에요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>DSR 공식</h3><ul><li>DSR(%) = <b>모든 대출 연간 원리금 ÷ 연소득 × 100</b></li><li>주택담보대출은 보통 <b>DSR 40%</b> 한도</li><li>만기가 길수록 연 상환액이 줄어 한도↑(총이자는 늘어남)</li></ul></div>'+
  '<div class="card warn"><h3>스트레스 DSR</h3><p>미래 금리 상승에 대비해 심사 시 실제 금리에 <b>가산금리</b>를 더해 계산합니다. 그만큼 한도가 줄어들고, 변동금리일수록 가산폭이 큽니다.</p></div>'+
  '</div>'+
  foot("출처 : 금융위원회 · 정보 제공 목적<br>실제 한도·금리는 은행 상담으로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">금융 · 한도 늘리기</span>'+
  '<h1>한도를 <span class="hl">늘리려면</span></h1>'+
  '<div class="sub">상환액을 줄이면 한도가 늘어나요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>방법</h3><ul><li>대출 만기를 길게(연 상환액 분산)</li><li>기존 대출(특히 신용대출) 상환액 줄이기</li><li>고정금리 상품은 스트레스 반영이 작을 수 있음</li></ul></div>'+
  '<div class="card gray"><h3>2026 기준금리</h3><p>한국은행 기준금리는 2026.11 연 3.25%입니다. 금리가 오르면 같은 소득이라도 한도가 줄어드니, 금리 시나리오를 함께 보세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 금융<br>DSR 계산기로 금리 시나리오별 한도를 확인하세요.")
 )
});

// 부가가치세
writeSet("2026-12-06_부가세",{
 thumb: sqbg("알고살자 · 세금","물건값 속 10%<br><span class=\"y\">부가가치세</span>","공급가 × 10% = 부가세<br><span style=\"color:#FFD400\">합계 = 공급가 ×1.1</span>"),
 info1: page(
  '<span class="eyebrow">세금 · 부가가치세</span>'+
  '<h1>부가세는 <span class="hl">10%</span></h1>'+
  '<div class="sub">소비자가 내고 사업자가 신고·납부해요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>계산</h3><ul><li>부가세 = <b>공급가액 × 10%</b></li><li>합계(소비자가) = 공급가액 × 1.1</li><li>합계에서 공급가 역산 = 합계 ÷ 1.1</li></ul></div>'+
  '<div class="card"><h3>납부세액</h3><ul><li>납부세액 = <b>매출세액 − 매입세액</b></li><li>매입 시 낸 부가세(매입세액)는 공제·환급</li><li>일반과세자는 1·7월(법인 분기) 신고</li></ul></div>'+
  '</div>'+
  foot("출처 : 부가가치세법 · 정보 제공 목적<br>정확한 신고는 홈택스로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">세금 · 간이과세</span>'+
  '<h1>간이과세 vs <span class="hl">일반과세</span></h1>'+
  '<div class="sub">연 매출에 따라 유형이 달라요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>간이과세</h3><ul><li>연 매출 <b>1억 400만원 미만</b> 개인사업자</li><li>낮은 세율(업종별 부가율) 적용, 세금계산서 발급 제한</li><li>연 매출 <b>4,800만원 미만</b>이면 부가세 납부 면제</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>업종·지역에 따라 간이과세 배제 기준이 있어 일반과세로 등록해야 하는 경우도 있습니다. 창업 전 업종·지역 기준을 확인하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 세금<br>부가세 계산기로 공급가·합계를 바로 환산하세요.")
 )
});
