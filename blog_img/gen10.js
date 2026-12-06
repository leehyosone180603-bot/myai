const {page,sqbg,foot,writeSet}=require("./genlib.js");

// 변비
writeSet("2026-12-06_변비",{
 thumb: sqbg("알고살자 · 건강음식","변비가 계속된다면<br><span class=\"y\">식이섬유·물·운동</span>","하루 식이섬유<br><span style=\"color:#FFD400\">20~25g</span>이 기본"),
 info1: page(
  '<span class="eyebrow">건강음식 · 변비</span>'+
  '<h1>변비, <span class="hl">세 가지</span>부터</h1>'+
  '<div class="sub">특별한 약보다 생활 습관이 먼저예요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>기본 3가지</h3><ul><li><b>식이섬유</b> 하루 20~25g(채소·과일·통곡물)</li><li><b>수분</b> 충분히 — 섬유가 물을 머금어야 효과</li><li><b>규칙적인 운동</b>과 일정한 배변 습관</li></ul></div>'+
  '<div class="card"><h3>좋은 음식</h3><ul><li>고구마·사과·키위·푸룬(말린 자두)</li><li>현미·귀리 등 통곡물, 콩류</li><li>요구르트 등 발효식품</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식 · 정보 제공 목적<br>증상이 오래가면 전문의 상담을 받으세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강음식 · 변비</span>'+
  '<h1>피할 것과 <span class="hl">병원</span> 신호</h1>'+
  '<div class="sub">갑작스러운 변화는 그냥 넘기지 마세요.</div>'+
  '<div class="cards">'+
  '<div class="card gray"><h3>줄이면 좋은 것</h3><ul><li>수분 부족 상태의 과한 식이섬유(오히려 더 막힐 수 있음)</li><li>과도한 카페인·음주로 인한 탈수</li><li>참는 습관 — 변의가 오면 미루지 않기</li></ul></div>'+
  '<div class="card warn"><h3>이럴 땐 진료</h3><ul><li>변에 피가 섞이거나 체중이 줄 때</li><li>갑자기 배변 습관이 크게 바뀌었을 때</li><li>심한 복통·구토가 동반될 때</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식<br>증상이 지속되면 전문의와 상담하세요.")
 )
});

// 역류성 식도염
writeSet("2026-12-06_역류성식도염",{
 thumb: sqbg("알고살자 · 건강정보","가슴이 타는 느낌<br><span class=\"y\">역류성 식도염</span>","야식·과식·눕기<br><span style=\"color:#FFD400\">습관부터</span>"),
 info1: page(
  '<span class="eyebrow">건강정보 · 역류성 식도염</span>'+
  '<h1>위산이 <span class="hl">역류</span>해요</h1>'+
  '<div class="sub">식도로 위산이 올라와 쓰린 느낌이 들어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>흔한 증상</h3><ul><li>가슴 쓰림(명치~가슴이 타는 느낌)</li><li>신트림, 목 이물감·쉰 목소리</li><li>눕거나 숙이면 심해지는 경향</li></ul></div>'+
  '<div class="card"><h3>잘 생기는 상황</h3><ul><li>과식·야식 후 바로 눕기</li><li>커피·탄산·기름진 음식·술</li><li>비만·흡연·꽉 끼는 옷</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보 · 정보 제공 목적<br>증상이 반복되면 전문의 상담을 받으세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강정보 · 생활 습관</span>'+
  '<h1>습관으로 <span class="hl">줄이기</span></h1>'+
  '<div class="sub">약과 함께 생활 교정이 중요해요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>도움이 되는 습관</h3><ul><li>한 번에 적게, 천천히 먹기</li><li>자기 <b>3시간 전</b>엔 음식 끝내기</li><li>잘 때 상체를 약간 높이기</li><li>커피·술·기름진 음식·탄산 줄이기</li></ul></div>'+
  '<div class="card warn"><h3>진료가 필요할 때</h3><p>삼킬 때 통증·음식이 걸리는 느낌, 체중 감소, 검은 변이 있으면 미루지 말고 진료받으세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보<br>증상이 지속되면 전문의와 상담하세요.")
 )
});

// 두통
writeSet("2026-12-06_두통",{
 thumb: sqbg("알고살자 · 건강정보","자주 오는 두통<br><span class=\"y\">종류부터</span>","긴장성 vs 편두통<br><span style=\"color:#FFD400\">대처가 달라요</span>"),
 info1: page(
  '<span class="eyebrow">건강정보 · 두통</span>'+
  '<h1>두통도 <span class="hl">종류</span>가 있다</h1>'+
  '<div class="sub">양상에 따라 흔한 두통을 나눠 봐요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>긴장성 두통</h3><ul><li>머리를 조이는 듯한 양쪽 통증</li><li>스트레스·자세·눈 피로와 관련</li><li>가장 흔한 형태</li></ul></div>'+
  '<div class="card"><h3>편두통</h3><ul><li>한쪽이 욱신거리고 심한 편</li><li>빛·소리에 예민, 구역질 동반 가능</li><li>움직이면 악화되는 경향</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보 · 정보 제공 목적<br>잦거나 심한 두통은 전문의 상담을 받으세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강정보 · 완화와 경고</span>'+
  '<h1>완화법과 <span class="hl">위험 신호</span></h1>'+
  '<div class="sub">갑작스러운 극심한 두통은 응급일 수 있어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>생활 속 완화</h3><ul><li>충분한 수면·수분, 규칙적인 식사</li><li>카페인·화면 사용 조절, 목·어깨 스트레칭</li><li>진통제 남용(주 2~3회 이상)은 오히려 두통 유발</li></ul></div>'+
  '<div class="card warn"><h3>바로 병원</h3><ul><li>벼락치듯 갑자기 극심한 두통</li><li>열·목 경직, 마비·말어눌·시야 이상 동반</li><li>평소와 전혀 다른 양상의 두통</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보<br>증상이 지속되거나 심하면 전문의와 상담하세요.")
 )
});

// 빈혈
writeSet("2026-12-06_빈혈",{
 thumb: sqbg("알고살자 · 건강음식","어지럽고 피곤하다면<br><span class=\"y\">빈혈</span>","철분 + <span style=\"color:#FFD400\">비타민C</span><br>함께 먹어요"),
 info1: page(
  '<span class="eyebrow">건강음식 · 빈혈</span>'+
  '<h1>철이 부족한 <span class="hl">빈혈</span></h1>'+
  '<div class="sub">가장 흔한 건 철결핍성 빈혈이에요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>흔한 증상</h3><ul><li>쉽게 피로하고 어지러움</li><li>얼굴·눈 밑이 창백, 숨이 참</li><li>손발이 차고 머리카락이 잘 빠지기도</li></ul></div>'+
  '<div class="card"><h3>철분이 많은 음식</h3><ul><li>붉은 살코기·간·달걀노른자</li><li>시금치·콩·두부, 굴·조개</li><li>철분 흡수는 <b>비타민C</b>와 함께 먹으면↑</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식 · 정보 제공 목적<br>증상이 지속되면 혈액검사로 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강음식 · 흡수 팁</span>'+
  '<h1>철분 <span class="hl">흡수</span>를 높이려면</h1>'+
  '<div class="sub">같이 먹는 것에 따라 흡수가 달라져요.</div>'+
  '<div class="cards">'+
  '<div class="card gray"><h3>흡수를 방해하는 것</h3><ul><li>식사 직후 진한 커피·녹차(탄닌)</li><li>칼슘 보충제와 동시 복용</li><li>→ 철분 음식과 시간 간격을 두기</li></ul></div>'+
  '<div class="card warn"><h3>진료가 필요할 때</h3><p>빈혈이 심하거나 지속되면 원인(출혈 등)을 찾아야 합니다. 철분제는 자가 판단보다 검사 후 복용을 권합니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식<br>증상이 지속되면 전문의와 상담하세요.")
 )
});

// 단백질
writeSet("2026-12-06_단백질",{
 thumb: sqbg("알고살자 · 건강음식","하루 단백질<br><span class=\"y\">얼마나 먹을까</span>","체중 1kg당<br><span style=\"color:#FFD400\">약 0.8~1.2g</span>"),
 info1: page(
  '<span class="eyebrow">건강음식 · 단백질</span>'+
  '<h1>하루 <span class="hl">권장량</span>부터</h1>'+
  '<div class="sub">활동량에 따라 조금씩 달라요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>기준</h3><ul><li>일반 성인: 체중 1kg당 <b>약 0.8~1.2g</b></li><li>60kg이면 하루 약 48~72g</li><li>운동·근육 증량 시 더 필요할 수 있음</li></ul></div>'+
  '<div class="card"><h3>단백질이 많은 음식</h3><ul><li>달걀·닭가슴살·생선·살코기</li><li>두부·콩·렌틸 등 식물성</li><li>그릭요구르트·우유</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식 · 정보 제공 목적<br>신장질환 등이 있으면 섭취량을 전문의와 상의하세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강음식 · 섭취 팁</span>'+
  '<h1><span class="hl">나눠서</span> 먹는 게 좋아요</h1>'+
  '<div class="sub">한 끼에 몰아 먹기보다 분배가 효율적이에요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>실천 팁</h3><ul><li>세 끼에 고르게 나눠 섭취</li><li>아침에 단백질을 챙기면 포만감↑</li><li>운동 후 단백질 + 탄수화물 함께</li></ul></div>'+
  '<div class="card gray"><h3>과하면?</h3><p>지나친 단백질·보충제 과다는 신장에 부담이 될 수 있어요. 음식으로 고르게 먹는 것이 기본이고, 보충제는 필요량을 넘지 않게.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강음식<br>개인 건강상태에 따라 적정량은 달라질 수 있습니다.")
 )
});

// 눈 피로
writeSet("2026-12-06_눈피로",{
 thumb: sqbg("알고살자 · 건강정보","화면 오래 보면<br><span class=\"y\">눈 피로</span>","<span style=\"color:#FFD400\">20-20-20</span> 규칙<br>으로 쉬어주기"),
 info1: page(
  '<span class="eyebrow">건강정보 · 디지털 눈 피로</span>'+
  '<h1>화면과 <span class="hl">눈 피로</span></h1>'+
  '<div class="sub">오래 집중하면 깜빡임이 줄어 건조해져요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>흔한 증상</h3><ul><li>눈이 뻑뻑하고 시림, 침침함</li><li>두통·목·어깨 결림 동반</li><li>초점이 잘 안 맞는 느낌</li></ul></div>'+
  '<div class="card formula"><h3>20-20-20 규칙</h3><ul><li><b>20분</b>마다</li><li><b>20피트(약 6m)</b> 먼 곳을</li><li><b>20초</b> 동안 바라보기</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보 · 정보 제공 목적<br>증상이 지속되면 안과 진료를 받으세요.")
 ),
 info2: page(
  '<span class="eyebrow">건강정보 · 눈 건강 습관</span>'+
  '<h1>눈을 <span class="hl">편하게</span> 하는 법</h1>'+
  '<div class="sub">작은 습관이 피로를 크게 줄여요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>생활 습관</h3><ul><li>의식적으로 자주 깜빡이기</li><li>화면은 눈높이보다 약간 아래·팔 길이 거리</li><li>건조하면 인공눈물, 실내 습도 관리</li><li>조명은 너무 밝거나 어둡지 않게</li></ul></div>'+
  '<div class="card warn"><h3>이럴 땐 안과</h3><p>시야가 흐려지거나 통증·충혈·번쩍임이 지속되면 단순 피로가 아닐 수 있으니 진료를 받으세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 건강정보<br>증상이 지속되면 전문의와 상담하세요.")
 )
});
