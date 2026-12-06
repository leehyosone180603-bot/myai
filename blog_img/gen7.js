const {page,sqbg,foot,writeSet}=require("./genlib.js");

// 양도소득세
writeSet("2026-12-06_양도소득세",{
 thumb: sqbg("알고살자 · 부동산세금","집 팔 때 내는<br><span class=\"y\">양도소득세</span>","1세대1주택 <span style=\"color:#FFD400\">12억 비과세</span><br>장기보유특별공제"),
 info1: page(
  '<span class="eyebrow">부동산세금 · 양도소득세</span>'+
  '<h1>양도세는 <span class="hl">이익</span>에만 매긴다</h1>'+
  '<div class="sub">판 값이 아니라 \'번 돈(양도차익)\'에 세금이 붙어요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>계산 순서</h3><ul><li>① 양도차익 = <b>양도가액 − 취득가액 − 필요경비</b></li><li>② − 장기보유특별공제</li><li>③ − 기본공제 250만원(연 1회)</li><li>④ × 세율(6~45% 누진) = 산출세액</li><li>⑤ + 지방소득세 10%</li></ul></div>'+
  '<div class="card"><h3>필요경비에 넣는 것</h3><ul><li>취득세·법무비·중개보수</li><li>발코니 확장 등 <b>자본적 지출</b></li><li>영수증·계약서로 증빙해야 인정</li></ul></div>'+
  '</div>'+
  foot("출처 : 소득세법 §55·§95 · 정보 제공 목적<br>실제 세액은 홈택스·세무사로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">부동산세금 · 비과세와 공제</span>'+
  '<h1>1주택 <span class="hl">12억</span>까지 비과세</h1>'+
  '<div class="sub">조건을 채우면 세금이 크게 줄어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>1세대1주택 비과세</h3><ul><li>2년 이상 보유(조정지역 취득분은 2년 거주)</li><li>양도가 <b>12억 이하면 전액 비과세</b></li><li>12억 초과분만 과세</li></ul></div>'+
  '<div class="card formula"><h3>장기보유특별공제</h3><ul><li>일반: 3년↑ 연 2%, 최대 30%</li><li>1주택: 보유 연 4% + 거주 연 4%, <b>최대 80%</b></li></ul></div>'+
  '<div class="card warn"><h3>다주택 중과 주의</h3><p>조정대상지역 2주택 +20%p, 3주택↑ +30%p가 더해지고 장특공제도 빠집니다. 연도·개편안에 따라 달라지니 확인하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 부동산세금<br>양도소득세 계산기로 미리 계산해 보세요.")
 )
});

// 취득세
writeSet("2026-12-06_취득세",{
 thumb: sqbg("알고살자 · 부동산세금","집 살 때 내는<br><span class=\"y\">취득세</span>","6억 이하 <span style=\"color:#FFD400\">1%</span><br>생애최초 200만 감면"),
 info1: page(
  '<span class="eyebrow">부동산세금 · 취득세</span>'+
  '<h1>주택 취득세 <span class="hl">세율표</span></h1>'+
  '<div class="sub">금액과 주택 수에 따라 세율이 달라져요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>구분(1주택)</th><th>세율</th></tr>'+
  '<tr class="hlrow"><td>6억 이하</td><td>1%</td></tr>'+
  '<tr><td>6억 ~ 9억</td><td>1~3% (구간식)</td></tr>'+
  '<tr><td>9억 초과</td><td>3%</td></tr></table></div>'+
  '<div class="card warn"><h3>다주택·법인 중과</h3><ul><li>조정 2주택 8% · 3주택↑ 12%</li><li>비조정 3주택 8% · 4주택↑·법인 12%</li><li>공시 1억 이하·일시적 2주택은 제외</li></ul></div>'+
  '</div>'+
  foot("출처 : 지방세법 §11·§13의2 · 정보 제공 목적<br>정확한 금액은 위택스로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">부동산세금 · 감면과 부가세목</span>'+
  '<h1>함께 붙는 세금과 <span class="hl">감면</span></h1>'+
  '<div class="sub">취득세만 내는 게 아니에요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>함께 내는 것</h3><ul><li>지방교육세(취득세율의 10%, 중과 0.4%)</li><li>농어촌특별세 — <b>전용 85㎡ 초과만</b> 0.2%</li></ul></div>'+
  '<div class="card formula"><h3>생애최초 감면</h3><ul><li>12억 이하 주택, 취득세 <b>최대 200만원</b> 감면</li><li>취득세가 200만 미만이면 전액 면제</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>생애최초 감면은 3년 내 매각·증여·임대 시 추징됩니다. 신고·납부는 취득일부터 60일 이내.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 부동산세금<br>취득세 계산기로 세대·면적별로 확인하세요.")
 )
});

// 전월세 전환율
writeSet("2026-12-06_전월세전환율",{
 thumb: sqbg("알고살자 · 부동산","전세를 월세로<br><span class=\"y\">바꿀 때 상한</span>","기준금리 3.25% →<br>주택 법정 <span style=\"color:#FFD400\">5.25%</span>"),
 info1: page(
  '<span class="eyebrow">부동산 · 전월세 전환율</span>'+
  '<h1>법정 전환율은 <span class="hl">기준금리</span> 연동</h1>'+
  '<div class="sub">집주인 마음대로 월세를 정할 수 없어요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>법정 전환율(상한)</h3><ul><li>주택 = min(10%, <b>기준금리 + 2%</b>)</li><li>2026.11 기준금리 3.25% → <b>5.25%</b></li><li>상가 = min(12%, 기준금리 × 4.5) → 12%</li></ul></div>'+
  '<div class="card"><h3>상한 월세 계산</h3><p>(기존 보증금 − 바꾼 뒤 보증금) × 전환율 ÷ 12</p><p style="font-size:.82em;color:#5b6b85;margin-top:6px">예: 보증금 1억을 월세로 → 1억 × 5.25% ÷ 12 ≈ <b>월 43.7만원</b>이 상한</p></div>'+
  '</div>'+
  foot("출처 : 주택임대차보호법 §7의2 · 정보 제공 목적<br>전월세 전환율 계산기로 바로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">부동산 · 월세 검증</span>'+
  '<h1>제시받은 월세, <span class="hl">적정</span>한가?</h1>'+
  '<div class="sub">법정 상한을 넘는지 꼭 확인하세요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>적용되는 경우</h3><ul><li>기존 계약의 <b>보증금을 월세로 전환</b>할 때</li><li>처음부터 월세로 맺는 신규 계약은 시장 전환율(상한과 다를 수 있음)</li></ul></div>'+
  '<div class="card warn"><h3>상한을 넘었다면</h3><p>초과분 반환을 청구하거나, 분쟁 시 주택임대차분쟁조정위원회에 상담할 수 있어요.</p></div>'+
  '<div class="card gray"><h3>기준금리가 오르면</h3><p>주택 상한은 \'기준금리+2%\'라 기준금리 인상 시 상한도 함께 올라갑니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 부동산<br>법정 상한은 기존 계약 전환에만 적용됩니다.")
 )
});

// 자동차세 연납
writeSet("2026-12-06_자동차세연납",{
 thumb: sqbg("알고살자 · 자동차세금","1월에 미리 내면<br><span class=\"y\">자동차세 할인</span>","연납 신청 <span style=\"color:#FFD400\">약 4.6%</span> 절약"),
 info1: page(
  '<span class="eyebrow">자동차세금 · 연납 할인</span>'+
  '<h1>연납은 <span class="hl">빠를수록</span> 이득</h1>'+
  '<div class="sub">신청 월 다음 달부터 남은 기간분을 깎아줘요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>신청 월</th><th>대략 할인율</th></tr>'+
  '<tr class="hlrow"><td>1월</td><td>약 4.6%</td></tr>'+
  '<tr><td>3월</td><td>약 3.8%</td></tr>'+
  '<tr><td>6월</td><td>약 2.5%</td></tr>'+
  '<tr><td>9월</td><td>약 1.3%</td></tr></table></div>'+
  '<div class="card"><h3>어떻게 신청?</h3><ul><li>위택스·이택스(서울), 각 지자체</li><li>1월 신청이 가장 할인폭이 큼</li><li>연세액 10만원 이하는 6월에 한 번에 부과</li></ul></div>'+
  '</div>'+
  foot("출처 : 지방세법 §127·128 · 정보 제공 목적<br>자동차세 계산기로 연납액을 미리 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">자동차세금 · 세액 구조</span>'+
  '<h1>자동차세는 <span class="hl">배기량</span>으로</h1>'+
  '<div class="sub">오래된 차일수록 세금이 줄어요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>비영업 승용 본세(cc당)</h3><ul><li>1,000cc 이하 80원</li><li>1,600cc 이하 140원</li><li>1,600cc 초과 200원</li><li>+ 지방교육세(자동차세의 30%)</li></ul></div>'+
  '<div class="card"><h3>차령 경감</h3><ul><li>3년차부터 매년 <b>5%씩</b> 감면</li><li>12년차 이상 <b>최대 50%</b></li><li>전기·수소차는 정액(비영업 10만원)</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 자동차세금<br>1,600cc 경계에서 세액 차이가 큽니다.")
 )
});

// 증여세
writeSet("2026-12-06_증여세",{
 thumb: sqbg("알고살자 · 세금","가족에게 재산 줄 때<br><span class=\"y\">증여세</span>","배우자 6억 · 자녀 <span style=\"color:#FFD400\">5천만</span> 공제"),
 info1: page(
  '<span class="eyebrow">세금 · 증여재산공제</span>'+
  '<h1>관계별 <span class="hl">공제</span>부터 확인</h1>'+
  '<div class="sub">10년 안에 받은 금액을 합쳐서 봐요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>증여자</th><th>공제(10년 합산)</th></tr>'+
  '<tr class="hlrow"><td>배우자</td><td>6억원</td></tr>'+
  '<tr><td>성년 자녀</td><td>5,000만원</td></tr>'+
  '<tr><td>미성년 자녀</td><td>2,000만원</td></tr>'+
  '<tr><td>기타 친족</td><td>1,000만원</td></tr></table></div>'+
  '<div class="card"><h3>혼인·출산 공제</h3><ul><li>2024년부터 추가 <b>1억원</b> 공제</li><li>혼인신고 전후 2년·출산 2년 내</li><li>기본 공제와 별도로 적용</li></ul></div>'+
  '</div>'+
  foot("출처 : 상증세법 §53 · 정보 제공 목적<br>정확한 금액은 홈택스·세무사로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">세금 · 세율과 취득세</span>'+
  '<h1>증여세 외에 <span class="hl">취득세</span>도</h1>'+
  '<div class="sub">부동산을 증여받으면 둘 다 내요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>증여세 계산</h3><ul><li>과세표준 = 증여재산 − 공제</li><li>× 세율(10~50% 누진) − 누진공제</li><li>− <b>신고세액공제 3%</b></li></ul></div>'+
  '<div class="card warn"><h3>부동산이면 취득세 별도</h3><ul><li>증여 취득세 <b>3.5%</b></li><li>조정지역 공시 3억↑ 주택은 12%(1주택자가 배우자·직계에 증여 시 제외)</li></ul></div>'+
  '<div class="card gray"><h3>저가 양도 주의</h3><p>가족 간 시세보다 낮은 가격의 양도는 증여로 간주(증여의제)될 수 있어요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 세금<br>증여세·취득세 계산기로 함께 확인하세요.")
 )
});

// 연말정산
writeSet("2026-12-06_연말정산",{
 thumb: sqbg("알고살자 · 세금","13월의 월급<br><span class=\"y\">연말정산</span>","공제 챙겨 <span style=\"color:#FFD400\">환급</span> 받기"),
 info1: page(
  '<span class="eyebrow">세금 · 연말정산</span>'+
  '<h1>소득공제 vs <span class="hl">세액공제</span></h1>'+
  '<div class="sub">둘의 차이를 알면 전략이 보여요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>소득공제</h3><ul><li>과세표준을 줄임 → 높은 세율 구간일수록 유리</li><li>신용카드·체크카드 사용액</li><li>주택청약·연금보험료 등</li></ul></div>'+
  '<div class="card formula"><h3>세액공제</h3><ul><li>세금에서 직접 차감 → 금액이 바로 환급</li><li><b>연금저축·IRP</b>(세액공제율 높음)</li><li>의료비·교육비·기부금·월세</li></ul></div>'+
  '</div>'+
  foot("출처 : 소득세법 · 정보 제공 목적<br>연말정산 환급 계산기로 미리 추정해 보세요.")
 ),
 info2: page(
  '<span class="eyebrow">세금 · 환급 팁</span>'+
  '<h1>놓치기 쉬운 <span class="hl">공제</span></h1>'+
  '<div class="sub">챙기면 환급이 늘어나요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>자주 놓치는 것</h3><ul><li>월세 세액공제(무주택·기준 충족 시)</li><li>안경·콘택트렌즈(1인 50만원 한도)</li><li>중고생 교복·취학 전 학원비</li><li>기부금·부양가족 추가공제</li></ul></div>'+
  '<div class="card formula"><h3>연금저축·IRP</h3><ul><li>연 최대 900만원 납입분 세액공제</li><li>총급여에 따라 13.2%~16.5%</li><li>연말 전 추가 납입으로 환급 ↑</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>부양가족은 소득요건(연 100만원, 근로소득만 500만원)을 확인하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 세금<br>연말정산 환급 계산기로 공제를 넣어보며 확인하세요.")
 )
});
