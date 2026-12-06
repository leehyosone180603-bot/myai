const {page,sqbg,foot,writeSet}=require("./genlib.js");

// 최저임금 2026
writeSet("2026-12-06_최저임금",{
 thumb: sqbg("알고살자 · 정책","2026년 최저임금<br><span class=\"y\">시급 10,320원</span>","월 환산 <span style=\"color:#FFD400\">2,156,880원</span><br>(주40시간·209시간)"),
 info1: page(
  '<span class="eyebrow">정책 · 최저임금</span>'+
  '<h1>2026 최저임금 <span class="hl">10,320원</span></h1>'+
  '<div class="sub">전년 대비 2.9% 올랐어요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>기준</th><th>최저 금액</th></tr>'+
  '<tr class="hlrow"><td>시급</td><td>10,320원</td></tr>'+
  '<tr><td>1일(8시간)</td><td>82,560원</td></tr>'+
  '<tr><td>월급(209시간)</td><td>2,156,880원</td></tr></table></div>'+
  '<div class="card"><h3>월 209시간이란?</h3><ul><li>주 40시간 + <b>주휴 8시간</b>을 더해 한 달 환산</li><li>(40+8) × 4.345주 ≈ 209시간</li><li>주휴수당이 월급에 포함된 계산</li></ul></div>'+
  '</div>'+
  foot("출처 : 최저임금위원회 2026 고시 · 정보 제공 목적<br>수습·업종별 예외는 별도 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">정책 · 최저임금 적용</span>'+
  '<h1>모든 사업장에 <span class="hl">적용</span></h1>'+
  '<div class="sub">1명이라도 고용하면 지켜야 해요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>알아둘 점</h3><ul><li>업종·규모와 관계없이 전 사업장 적용</li><li>수습 3개월은 90%까지 감액 가능(1년 이상 계약·단순노무 제외)</li><li>최저임금 미달 지급은 법 위반</li></ul></div>'+
  '<div class="card gray"><h3>내 월급 확인</h3><p>시급제·일급제라면 주휴수당까지 포함해 월 환산액이 최저임금 이상인지 확인하세요. 포함 여부로 금액이 달라집니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 정책<br>알바 급여·주휴수당은 알바 급여 계산기로 확인하세요.")
 )
});

// 실업급여
writeSet("2026-12-06_실업급여",{
 thumb: sqbg("알고살자 · 정책","퇴사 후 받는<br><span class=\"y\">실업급여</span>","평균임금 60%<br><span style=\"color:#FFD400\">최대 270일</span>"),
 info1: page(
  '<span class="eyebrow">정책 · 구직급여</span>'+
  '<h1>실업급여 <span class="hl">받는 조건</span></h1>'+
  '<div class="sub">자발적 퇴사는 원칙적으로 제외돼요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>핵심 요건</h3><ul><li>이직 전 18개월 중 고용보험 <b>180일 이상</b></li><li>비자발적 이직(권고사직·계약만료 등)</li><li>일할 의사·능력이 있고 적극 구직</li></ul></div>'+
  '<div class="card"><h3>지급액</h3><ul><li>1일 = 평균임금의 <b>60%</b></li><li>상한 <b>66,000원대</b>, 하한 <b>66,000원대</b>(최저임금 80%)</li><li>상·하한 차이가 작아 8시간 근무자는 좁은 범위</li></ul></div>'+
  '</div>'+
  foot("출처 : 고용보험법 2026 · 정보 제공 목적<br>정확한 수급·금액은 고용센터로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">정책 · 수급 기간</span>'+
  '<h1>얼마나 <span class="hl">오래</span> 받나</h1>'+
  '<div class="sub">나이와 가입기간에 따라 달라요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>가입기간</th><th>50세 미만</th><th>50세↑·장애</th></tr>'+
  '<tr><td>1년 미만</td><td>120일</td><td>120일</td></tr>'+
  '<tr class="hlrow"><td>1~3년</td><td>150일</td><td>180일</td></tr>'+
  '<tr><td>5~10년</td><td>210일</td><td>240일</td></tr>'+
  '<tr><td>10년 이상</td><td>240일</td><td>270일</td></tr></table></div>'+
  '<div class="card gray"><h3>신청은 빨리</h3><p>퇴사 다음 날부터 12개월이 지나면 남은 일수가 있어도 받지 못할 수 있어요. 이직 후 바로 워크넷 구직등록·수급신청을 하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 정책<br>실업급여 계산기로 예상 일액·총액을 확인하세요.")
 )
});

// 국민연금 수령 나이
writeSet("2026-12-06_국민연금나이",{
 thumb: sqbg("알고살자 · 정책","국민연금<br><span class=\"y\">몇 살부터 받나</span>","출생연도별<br><span style=\"color:#FFD400\">60~65세</span>"),
 info1: page(
  '<span class="eyebrow">정책 · 노령연금</span>'+
  '<h1>수령 나이는 <span class="hl">출생연도</span>별</h1>'+
  '<div class="sub">점점 늦춰져 69년생부터 65세예요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>출생연도</th><th>수령 나이</th></tr>'+
  '<tr><td>1953~56년생</td><td>61세</td></tr>'+
  '<tr><td>1957~60년생</td><td>62세</td></tr>'+
  '<tr><td>1961~64년생</td><td>63세</td></tr>'+
  '<tr><td>1965~68년생</td><td>64세</td></tr>'+
  '<tr class="hlrow"><td>1969년생 이후</td><td>65세</td></tr></table></div>'+
  '<div class="card"><h3>받으려면</h3><ul><li>가입기간(납부) <b>10년 이상</b></li><li>수령 나이 도달 시 노령연금 지급</li></ul></div>'+
  '</div>'+
  foot("출처 : 국민연금법 · 정보 제공 목적<br>정확한 시점·예상액은 국민연금공단에서 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">정책 · 조기·연기연금</span>'+
  '<h1>당겨 받기 vs <span class="hl">미뤄 받기</span></h1>'+
  '<div class="sub">받는 시점을 조정할 수 있어요.</div>'+
  '<div class="cards">'+
  '<div class="card warn"><h3>조기노령연금</h3><p>최대 5년 당겨 받을 수 있지만, 1년 당길 때마다 약 <b>6%씩 감액</b>(최대 30% 감액)됩니다. 소득이 없을 때 선택지예요.</p></div>'+
  '<div class="card formula"><h3>연기연금</h3><ul><li>최대 5년 미뤄 받으면 1년당 약 <b>7.2% 증액</b></li><li>5년 미루면 최대 36% 더 받음</li><li>건강·다른 소득이 있으면 유리</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 정책<br>출생연도별 나이는 만 나이 계산기로 확인하세요.")
 )
});

// 주휴수당
writeSet("2026-12-06_주휴수당",{
 thumb: sqbg("알고살자 · 정책","주 15시간 이상이면<br><span class=\"y\">주휴수당</span>","하루치 임금을<br><span style=\"color:#FFD400\">더 받아요</span>"),
 info1: page(
  '<span class="eyebrow">정책 · 주휴수당</span>'+
  '<h1>주휴수당 <span class="hl">받는 조건</span></h1>'+
  '<div class="sub">알바도 조건을 채우면 받아요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>두 가지 조건</h3><ul><li>1주 소정근로시간 <b>15시간 이상</b></li><li>그 주에 <b>결근 없이</b> 개근</li><li>둘 다 충족하면 하루치 유급휴일(주휴) 발생</li></ul></div>'+
  '<div class="card"><h3>얼마?</h3><ul><li>주휴수당 = 1일 소정근로시간 × 시급</li><li>주 40시간(하루 8시간)이면 8시간분 추가</li><li>주 15~40시간은 비례 계산</li></ul></div>'+
  '</div>'+
  foot("출처 : 근로기준법 §55 · 정보 제공 목적<br>실제 지급은 사업장·노무사로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">정책 · 주휴수당 예시</span>'+
  '<h1>주휴 포함 <span class="hl">실제 시급</span></h1>'+
  '<div class="sub">주휴수당을 더하면 체감 시급이 올라가요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>예시 (주 40시간)</h3><ul><li>주 40시간 × 시급 = 기본 주급</li><li>+ 주휴 8시간분</li><li>→ 실제로는 <b>48시간분</b>을 받는 셈</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>월급제에는 보통 주휴수당이 포함돼 있습니다(월 209시간 기준). 시급·일급제라면 주휴수당이 따로 지급되는지 꼭 확인하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 정책<br>알바 급여 계산기로 주휴 포함 급여를 확인하세요.")
 )
});

// 종합소득세
writeSet("2026-12-06_종합소득세",{
 thumb: sqbg("알고살자 · 세금","5월엔 꼭<br><span class=\"y\">종합소득세 신고</span>","프리랜서·사업자<br><span style=\"color:#FFD400\">6~45% 누진</span>"),
 info1: page(
  '<span class="eyebrow">세금 · 종합소득세</span>'+
  '<h1>5월은 <span class="hl">종소세</span>의 달</h1>'+
  '<div class="sub">1년 소득을 모아 신고·정산해요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>신고 대상</h3><ul><li>프리랜서(3.3% 원천징수)·개인사업자</li><li>근로 외 다른 소득이 있는 직장인</li><li>금융·임대·기타소득 합산 대상</li></ul></div>'+
  '<div class="card formula"><h3>계산 흐름</h3><ul><li>종합소득금액 − 소득공제 = 과세표준</li><li>× <b>세율 6~45%</b> − 누진공제</li><li>− 세액공제·기납부세액(3.3% 등)</li></ul></div>'+
  '</div>'+
  foot("출처 : 소득세법 §55 · 정보 제공 목적<br>정확한 신고는 홈택스로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">세금 · 세율표</span>'+
  '<h1>소득세 <span class="hl">세율</span> 6~45%</h1>'+
  '<div class="sub">과세표준 구간이 오를수록 세율도 올라요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>과세표준</th><th>세율</th></tr>'+
  '<tr class="hlrow"><td>1,400만원 이하</td><td>6%</td></tr>'+
  '<tr><td>5,000만원 이하</td><td>15%</td></tr>'+
  '<tr><td>8,800만원 이하</td><td>24%</td></tr>'+
  '<tr><td>1.5억 이하</td><td>35%</td></tr>'+
  '<tr><td>10억 초과</td><td>45%</td></tr></table></div>'+
  '<div class="card gray"><h3>5월 안 하면?</h3><p>신고하지 않으면 가산세가 붙고, 오히려 돌려받을 환급을 놓칠 수 있어요. 경비·공제 자료를 미리 모아두세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 세금<br>프리랜서 세금·연봉 계산기로 예상세액을 확인하세요.")
 )
});

// 4대보험 가입 기준
writeSet("2026-12-06_4대보험가입",{
 thumb: sqbg("알고살자 · 정책","알바도 가입?<br><span class=\"y\">4대보험 기준</span>","월 60시간·주 15시간<br><span style=\"color:#FFD400\">넘으면 대상</span>"),
 info1: page(
  '<span class="eyebrow">정책 · 4대보험 가입</span>'+
  '<h1>가입 <span class="hl">기준</span>은 근로시간</h1>'+
  '<div class="sub">초단시간이면 일부만 적용돼요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>일반 기준</h3><ul><li>월 <b>60시간(주 15시간) 이상</b> 근무 → 4대보험 가입 대상</li><li>국민연금·건강보험·고용보험·산재보험</li></ul></div>'+
  '<div class="card warn"><h3>초단시간(주 15시간 미만)</h3><ul><li>산재보험은 <b>무조건 적용</b></li><li>고용보험은 3개월 이상 계속 근로 시 적용될 수 있음</li><li>국민연금·건강은 보통 제외(직장가입)</li></ul></div>'+
  '</div>'+
  foot("출처 : 4대사회보험 안내 2026 · 정보 제공 목적<br>정확한 가입은 공단·사업장으로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">정책 · 보험료 부담</span>'+
  '<h1>보험료는 <span class="hl">회사와 절반씩</span></h1>'+
  '<div class="sub">산재는 전액 회사가 부담해요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>보험</th><th>근로자</th></tr>'+
  '<tr class="hlrow"><td>국민연금</td><td>4.75%</td></tr>'+
  '<tr><td>건강보험</td><td>3.595%</td></tr>'+
  '<tr><td>고용보험</td><td>0.9%</td></tr>'+
  '<tr><td>산재보험</td><td>0% (전액 사업주)</td></tr></table></div>'+
  '<div class="card gray"><h3>두루누리 지원</h3><p>소규모 사업장 저임금 근로자는 국민연금·고용보험료 일부를 국가가 지원해 실제 부담이 줄 수 있어요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 정책<br>4대보험 계산기로 월 보험료를 확인하세요.")
 )
});
