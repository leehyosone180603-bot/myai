const {page,sqbg,foot,writeSet}=require("./genlib.js");

// 다이어트
writeSet("2026-12-06_다이어트",{
 thumb: sqbg("알고살자 · 건강음식","무리한 굶기 대신<br><span class=\"y\">건강한 다이어트</span>","주 <span style=\"color:#FFD400\">0.5~1kg</span><br>천천히가 정답"),
 info1: page(
  '<span class="eyebrow">건강음식 · 다이어트</span>'+
  '<h1>핵심은 <span class="hl">에너지 적자</span></h1>'+
  '<div class="sub">먹는 양 < 쓰는 양이면 빠져요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>기본 원칙</h3><ul><li>섭취 < 소비 칼로리(적당한 적자)</li><li>속도는 <b>주 0.5~1kg</b>이 안전·유지에 유리</li><li>단백질·식이섬유로 포만감 챙기기</li></ul></div>'+
  '<div class="card"><h3>식단 팁</h3><ul><li>정제 탄수·당음료 줄이기</li><li>채소·단백질 먼저, 천천히 먹기</li><li>극단적 원푸드·굶기는 요요 위험↑</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식 · 정보 제공 목적<br>질환이 있으면 식단·운동을 전문가와 상의하세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강음식 · 유지</span>'+
  '<h1>요요 없이 <span class="hl">유지</span>하기</h1>'+
  '<div class="sub">빼는 것보다 유지가 더 중요해요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>습관으로 만들기</h3><ul><li>근력운동으로 기초대사 지키기</li><li>충분한 수면(부족하면 식욕↑)</li><li>주 단위로 체중·식사 기록</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>체중은 수분·대변 등으로 하루에도 출렁입니다. 하루 숫자에 일희일비하지 말고 1~2주 흐름을 보세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식<br>BMI·기초대사량 계산기로 목표를 잡아보세요.")
 )
});

// 카페인
writeSet("2026-12-06_카페인",{
 thumb: sqbg("알고살자 · 건강음식","커피 하루 몇 잔?<br><span class=\"y\">카페인 적정량</span>","성인 <span style=\"color:#FFD400\">400mg</span><br>임산부는 300mg"),
 info1: page(
  '<span class="eyebrow">건강음식 · 카페인</span>'+
  '<h1>하루 <span class="hl">권고량</span>부터</h1>'+
  '<div class="sub">식약처 최대 일일섭취권고량 기준이에요.</div>'+
  '<div class="cards">'+
  '<div class="card" style="padding:28px 30px"><table><tr><th>대상</th><th>하루 권고(최대)</th></tr>'+
  '<tr class="hlrow"><td>성인</td><td>400mg</td></tr>'+
  '<tr><td>임산부</td><td>300mg</td></tr>'+
  '<tr><td>어린이·청소년</td><td>체중 1kg당 2.5mg</td></tr></table></div>'+
  '<div class="card"><h3>얼마나 들었나(대략)</h3><ul><li>커피전문점 아메리카노 약 100~150mg</li><li>캔커피·에너지음료 제품마다 차이 큼</li><li>성인 기준 하루 약 3~4잔 안팎</li></ul></div>'+
  '</div>'+
  foot("출처 : 식약처 카페인 권고 · 정보 제공 목적<br>제품별 함량은 라벨로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강음식 · 카페인</span>'+
  '<h1>너무 많으면 <span class="hl">이런 신호</span></h1>'+
  '<div class="sub">사람마다 민감도가 달라요.</div>'+
  '<div class="cards">'+
  '<div class="card warn"><h3>과다 신호</h3><ul><li>두근거림·손떨림·불안</li><li>잠들기 어려움(오후 카페인이 수면 방해)</li><li>속 쓰림·이뇨로 인한 탈수</li></ul></div>'+
  '<div class="card gray"><h3>줄이는 팁</h3><p>오후 2시 이후 카페인을 줄이면 수면에 도움이 됩니다. 디카페인·물로 바꾸고, 갑자기 끊기보다 서서히 줄이세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식<br>불면이 지속되면 생활습관부터 점검하세요.")
 )
});

// 금연
writeSet("2026-12-06_금연",{
 thumb: sqbg("알고살자 · 건강정보","담배 끊으면<br><span class=\"y\">몸이 바뀐다</span>","끊은 순간부터<br><span style=\"color:#FFD400\">회복 시작</span>"),
 info1: page(
  '<span class="eyebrow">건강정보 · 금연</span>'+
  '<h1>금연 후 <span class="hl">몸의 변화</span></h1>'+
  '<div class="sub">생각보다 빨리 회복이 시작돼요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>시간대별 변화</h3><ul><li><b>20분</b>: 혈압·맥박이 안정되기 시작</li><li><b>하루</b>: 혈중 일산화탄소가 줄어듦</li><li><b>수주~수개월</b>: 폐 기능·혈액순환 개선</li><li><b>1년</b>: 심혈관 위험이 상당히 감소</li></ul></div>'+
  '<div class="card"><h3>왜 어려울까</h3><ul><li>니코틴 의존(금단 증상)</li><li>습관·상황과 연결된 흡연 신호</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보 · 정보 제공 목적<br>금연이 힘들면 금연클리닉·전문가 도움을 받으세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강정보 · 금연 방법</span>'+
  '<h1>성공률 높이는 <span class="hl">방법</span></h1>'+
  '<div class="sub">혼자보다 도움을 받으면 쉬워져요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>실천 팁</h3><ul><li>금연 날짜를 정하고 주변에 알리기</li><li>흡연 신호(커피·술·스트레스) 대체 행동 만들기</li><li>보건소 금연클리닉·금연상담전화 활용</li></ul></div>'+
  '<div class="card gray"><h3>도움 수단</h3><p>니코틴 패치·껌 등 보조제나 의사 상담이 금단을 줄여 성공률을 높입니다. 한두 번 실패해도 다시 시도하는 것이 중요해요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보<br>금연 지원은 보건소·금연상담전화(1544-9030)를 이용하세요.")
 )
});

// 물 섭취량
writeSet("2026-12-06_물섭취",{
 thumb: sqbg("알고살자 · 건강음식","하루 물<br><span class=\"y\">얼마나 마실까</span>","보통 <span style=\"color:#FFD400\">1.5~2L</span><br>(음식 포함)"),
 info1: page(
  '<span class="eyebrow">건강음식 · 수분</span>'+
  '<h1>하루 수분 <span class="hl">기준</span></h1>'+
  '<div class="sub">음식 속 수분까지 합친 양이에요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>대략의 기준</h3><ul><li>하루 수분 약 <b>1.5~2L</b>(음식 포함)</li><li>순수 물로는 6~8컵 정도가 흔한 권장</li><li>활동량·날씨·체격에 따라 달라짐</li></ul></div>'+
  '<div class="card"><h3>이럴 땐 더</h3><ul><li>운동·더운 날·땀을 많이 흘릴 때</li><li>발열·설사 등 수분 손실이 클 때</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식 · 정보 제공 목적<br>신장·심장 질환이 있으면 섭취량을 전문의와 상의하세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강음식 · 수분</span>'+
  '<h1><span class="hl">신호</span>로 확인하기</h1>'+
  '<div class="sub">색과 느낌으로 간단히 체크해요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>부족 신호</h3><ul><li>소변 색이 진하고 양이 적음</li><li>입마름·두통·피로·집중력 저하</li><li>목이 마르기 전에 조금씩 자주 마시기</li></ul></div>'+
  '<div class="card gray"><h3>과하면?</h3><p>드물지만 단시간에 지나치게 많이 마시면 전해질 불균형이 생길 수 있어요. 한 번에 몰아 마시기보다 나눠 마시세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식<br>하루 물 섭취량 계산기로 체중별 권장량을 확인하세요.")
 )
});

// 거북목
writeSet("2026-12-06_거북목",{
 thumb: sqbg("알고살자 · 건강정보","목이 앞으로<br><span class=\"y\">거북목 증후군</span>","화면 눈높이 ·<br><span style=\"color:#FFD400\">자주 스트레칭</span>"),
 info1: page(
  '<span class="eyebrow">건강정보 · 거북목</span>'+
  '<h1>목이 <span class="hl">앞으로</span> 빠진다</h1>'+
  '<div class="sub">장시간 화면·스마트폰 사용이 원인이에요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>흔한 증상</h3><ul><li>목·어깨 뻐근함, 두통</li><li>등 윗부분 결림, 팔 저림으로 이어지기도</li><li>옆에서 보면 귀가 어깨보다 앞</li></ul></div>'+
  '<div class="card"><h3>왜 생기나</h3><ul><li>고개를 숙인 자세를 오래 유지</li><li>머리 무게가 목에 크게 실림</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보 · 정보 제공 목적<br>저림·통증이 지속되면 전문의 상담을 받으세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강정보 · 자세 교정</span>'+
  '<h1>자세부터 <span class="hl">바로잡기</span></h1>'+
  '<div class="sub">환경을 바꾸면 통증이 줄어요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>생활 습관</h3><ul><li>모니터 상단을 <b>눈높이</b>에 맞추기</li><li>스마트폰은 눈높이로 들어서 보기</li><li><b>1시간마다</b> 일어나 목·어깨 스트레칭</li><li>턱을 살짝 당기는 바른 자세 유지</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>이미 굳은 자세는 꾸준한 스트레칭·근력 운동으로 서서히 개선됩니다. 통증이 심하면 무리하지 말고 진료받으세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보<br>증상이 지속되면 전문의와 상담하세요.")
 )
});

// 음주와 간 건강
writeSet("2026-12-06_음주간건강",{
 thumb: sqbg("알고살자 · 건강정보","술과 간 건강<br><span class=\"y\">적정 음주</span>","간에 <span style=\"color:#FFD400\">쉬는 날</span>을<br>주세요"),
 info1: page(
  '<span class="eyebrow">건강정보 · 음주와 간</span>'+
  '<h1>간은 <span class="hl">조용히</span> 상한다</h1>'+
  '<div class="sub">초기엔 증상이 거의 없는 편이에요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>알아둘 점</h3><ul><li>과음이 지속되면 지방간→간염→간경변으로 진행 가능</li><li>간은 손상돼도 증상이 늦게 나타남</li><li>WHO는 "건강에 안전한 음주량은 없다"고 봄</li></ul></div>'+
  '<div class="card"><h3>줄이는 습관</h3><ul><li>주 2~3일 이상 <b>술 쉬는 날</b> 두기</li><li>천천히·물과 함께, 공복 음주 피하기</li><li>해장술은 회복에 도움이 안 됨</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보 · 정보 제공 목적<br>건강검진으로 간수치를 주기적으로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강정보 · 간 건강</span>'+
  '<h1>간을 위한 <span class="hl">생활</span></h1>'+
  '<div class="sub">술 외에도 간에 영향을 주는 게 많아요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>도움이 되는 것</h3><ul><li>균형 잡힌 식사·적정 체중(지방간 예방)</li><li>약·건강보조식품 과용 주의(간 부담)</li><li>B·C형 간염 검사·예방접종 확인</li></ul></div>'+
  '<div class="card warn"><h3>진료가 필요할 때</h3><p>심한 피로·황달(눈·피부가 노래짐)·오른쪽 윗배 통증이 있으면 미루지 말고 진료를 받으세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보<br>증상이 지속되면 전문의와 상담하세요.")
 )
});
