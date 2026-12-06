const {page,sqbg,foot,writeSet}=require("./genlib.js");

// 보이스피싱
writeSet("2026-12-06_보이스피싱",{
 thumb: sqbg("알고살자 · 디지털","전화로 돈을 요구하면<br><span class=\"y\">보이스피싱</span>","일단 <span style=\"color:#FFD400\">끊고</span><br>직접 확인"),
 info1: page(
  '<span class="eyebrow">디지털 · 보이스피싱</span>'+
  '<h1>기관은 <span class="hl">돈을 요구</span> 안 한다</h1>'+
  '<div class="sub">검찰·경찰·금융기관을 사칭해요.</div>'+
  '<div class="cards">'+
  '<div class="card warn"><h3>이런 전화 의심</h3><ul><li>"수사 중이니 안전계좌로 이체하라"</li><li>"대출 승인됐으니 기존 대출부터 상환"</li><li>개인정보·OTP·앱 설치를 유도</li></ul></div>'+
  '<div class="card formula"><h3>대처 3단계</h3><ul><li>① 일단 <b>전화를 끊는다</b></li><li>② 해당 기관 <b>공식번호</b>로 직접 확인</li><li>③ 의심되면 112·금감원(1332) 상담</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털 · 정보 제공 목적<br>피해 발생 시 즉시 112·지급정지를 요청하세요.")
 ),
 info2: page(
  '<span class="eyebrow">디지털 · 피해 예방</span>'+
  '<h1>앱 설치·원격은 <span class="hl">금물</span></h1>'+
  '<div class="sub">\'악성 앱\'이 더 위험해요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>절대 하지 말 것</h3><ul><li>모르는 링크·앱(원격제어) 설치</li><li>OTP·비밀번호·카드번호 불러주기</li><li>현금 전달·상품권 구매 요구 따르기</li></ul></div>'+
  '<div class="card gray"><h3>이미 송금했다면</h3><p>지체 없이 은행에 <b>지급정지</b>를 요청하고 112에 신고하세요. 빠를수록 피해금 환급 가능성이 높아집니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털<br>보이스피싱 신고·상담 금융감독원 1332")
 )
});

// 스미싱
writeSet("2026-12-06_스미싱",{
 thumb: sqbg("알고살자 · 디지털","문자 속 링크<br><span class=\"y\">스미싱</span>","의심되면 <span style=\"color:#FFD400\">누르지 말기</span>"),
 info1: page(
  '<span class="eyebrow">디지털 · 스미싱</span>'+
  '<h1>문자 <span class="hl">링크</span>를 조심</h1>'+
  '<div class="sub">택배·청첩장·과태료를 사칭해요.</div>'+
  '<div class="cards">'+
  '<div class="card warn"><h3>흔한 수법</h3><ul><li>"택배 주소 오류, 확인 요망" + 링크</li><li>"교통 과태료·건강검진 안내" + 링크</li><li>모바일 청첩장·부고 사칭</li></ul></div>'+
  '<div class="card formula"><h3>기본 대응</h3><ul><li>출처 불명 링크는 <b>누르지 않기</b></li><li>앱은 <b>공식 스토어</b>에서만 설치</li><li>의심 문자는 삭제·신고(118)</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털 · 정보 제공 목적<br>스미싱 신고·상담 한국인터넷진흥원 118")
 ),
 info2: page(
  '<span class="eyebrow">디지털 · 눌렀다면</span>'+
  '<h1>실수로 <span class="hl">눌렀다면</span></h1>'+
  '<div class="sub">빠르게 차단하면 피해를 줄여요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>바로 할 일</h3><ul><li>설치된 앱이 있으면 즉시 삭제</li><li>모바일 백신으로 검사</li><li>통신사 \'소액결제 차단\' 확인</li><li>비밀번호 변경·금융앱 점검</li></ul></div>'+
  '<div class="card gray"><h3>예방 설정</h3><p>\'출처를 알 수 없는 앱 설치\'를 꺼두고, 소액결제 한도를 낮추거나 차단해 두면 피해를 줄일 수 있어요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털<br>피해가 의심되면 118·112에 신고하세요.")
 )
});

// 스마트폰 느려짐
writeSet("2026-12-06_스마트폰느려짐",{
 thumb: sqbg("알고살자 · 디지털","스마트폰이 느려졌다면<br><span class=\"y\">저장공간부터</span>","캐시·앱 정리로<br><span style=\"color:#FFD400\">가볍게</span>"),
 info1: page(
  '<span class="eyebrow">디지털 · 스마트폰</span>'+
  '<h1>느려짐, <span class="hl">저장공간</span>부터</h1>'+
  '<div class="sub">꽉 찬 저장공간이 흔한 원인이에요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>기본 정리</h3><ul><li>안 쓰는 앱 삭제, 사진·영상 백업 후 정리</li><li>앱 <b>캐시 삭제</b>(설정 → 저장공간)</li><li>저장공간은 <b>여유 10~20%</b> 유지</li></ul></div>'+
  '<div class="card"><h3>그 밖에</h3><ul><li>재부팅으로 임시 메모리 정리</li><li>배경에서 도는 앱·위젯 줄이기</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털 · 정보 제공 목적<br>기종·OS에 따라 메뉴 위치가 다를 수 있어요.")
 ),
 info2: page(
  '<span class="eyebrow">디지털 · 배터리·업데이트</span>'+
  '<h1>오래 <span class="hl">쾌적</span>하게</h1>'+
  '<div class="sub">작은 설정이 수명을 늘려요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>관리 팁</h3><ul><li>OS·앱은 최신으로 업데이트(보안·최적화)</li><li>화면 밝기·자동 동기화 조절로 배터리 절약</li><li>과도한 발열 시 충전하며 사용 자제</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>배터리는 20~80% 구간에서 충전하면 수명에 유리하다고 알려져 있어요. 정체불명 \'최적화 앱\'은 오히려 광고·과부하가 될 수 있습니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털<br>이상이 지속되면 공식 서비스센터에 문의하세요.")
 )
});

// 데이터 절약
writeSet("2026-12-06_데이터절약",{
 thumb: sqbg("알고살자 · 디지털","데이터 금방 소진?<br><span class=\"y\">절약하는 법</span>","와이파이 ·<span style=\"color:#FFD400\">자동재생 OFF</span>"),
 info1: page(
  '<span class="eyebrow">디지털 · 데이터</span>'+
  '<h1>어디서 <span class="hl">새는지</span>부터</h1>'+
  '<div class="sub">영상·자동 업데이트가 주범이에요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>큰 절약 포인트</h3><ul><li>동영상·SNS <b>자동재생 끄기</b></li><li>앱 업데이트·백업은 <b>와이파이에서만</b></li><li>스트리밍 화질을 자동/낮음으로</li></ul></div>'+
  '<div class="card"><h3>확인 습관</h3><ul><li>설정에서 앱별 데이터 사용량 확인</li><li>많이 쓰는 앱은 \'데이터 절약 모드\'</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털 · 정보 제공 목적<br>요금제·데이터는 통신사 앱에서 확인하세요.")
 ),
 info2: page(
  '<span class="eyebrow">디지털 · 요금제</span>'+
  '<h1>요금제도 <span class="hl">점검</span></h1>'+
  '<div class="sub">쓰는 만큼에 맞추면 돈이 굳어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>점검 포인트</h3><ul><li>최근 3개월 평균 데이터 사용량 확인</li><li>많이 남으면 낮은 요금제로 조정</li><li>알뜰폰(MVNO)·결합할인 비교</li></ul></div>'+
  '<div class="card gray"><h3>팁</h3><p>집·회사 와이파이를 자동 연결로 설정하면 데이터를 크게 아낄 수 있어요. 테더링(핫스팟)도 데이터를 빠르게 소모하니 주의하세요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털<br>요금제 변경은 통신사 약정·조건을 확인하세요.")
 )
});

// 개인정보 보호
writeSet("2026-12-06_개인정보보호",{
 thumb: sqbg("알고살자 · 디지털","계정 지키는<br><span class=\"y\">개인정보 보호</span>","강한 비밀번호 ·<span style=\"color:#FFD400\">2단계 인증</span>"),
 info1: page(
  '<span class="eyebrow">디지털 · 개인정보</span>'+
  '<h1>비밀번호부터 <span class="hl">튼튼하게</span></h1>'+
  '<div class="sub">같은 비번 돌려쓰기가 가장 위험해요.</div>'+
  '<div class="cards">'+
  '<div class="card formula"><h3>비밀번호 수칙</h3><ul><li>사이트마다 <b>다른 비밀번호</b></li><li>길고 예측 어려운 조합(생일·연속숫자 금지)</li><li>비밀번호 관리 앱 활용</li></ul></div>'+
  '<div class="card"><h3>2단계 인증</h3><ul><li>문자·앱 OTP로 <b>2단계 인증</b> 켜기</li><li>중요 계정(메일·금융)은 꼭 적용</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털 · 정보 제공 목적<br>유출이 의심되면 즉시 비밀번호를 변경하세요.")
 ),
 info2: page(
  '<span class="eyebrow">디지털 · 정보 관리</span>'+
  '<h1>흘리지 않게 <span class="hl">관리</span></h1>'+
  '<div class="sub">무심코 남긴 정보가 악용될 수 있어요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>생활 속 습관</h3><ul><li>앱 권한(위치·연락처) 꼭 필요한 것만 허용</li><li>택배 송장·서류는 개인정보 지우고 폐기</li><li>공용 PC에선 로그아웃·자동저장 끄기</li></ul></div>'+
  '<div class="card gray"><h3>점검</h3><p>안 쓰는 계정·가입 서비스를 정리하고, 내 명의로 가입된 통신·대출이 있는지 주기적으로 확인하면 피해를 줄일 수 있어요.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털<br>개인정보 침해 신고 118(KISA)")
 )
});

// 공공 와이파이 보안
writeSet("2026-12-06_와이파이보안",{
 thumb: sqbg("알고살자 · 디지털","카페 와이파이<br><span class=\"y\">안전할까</span>","공용망에선 <span style=\"color:#FFD400\">금융 자제</span>"),
 info1: page(
  '<span class="eyebrow">디지털 · 와이파이 보안</span>'+
  '<h1>공용 와이파이는 <span class="hl">조심</span></h1>'+
  '<div class="sub">누가 엿볼 수 있는 열린 길이에요.</div>'+
  '<div class="cards">'+
  '<div class="card warn"><h3>공용망 주의</h3><ul><li>비밀번호 없는 개방형 와이파이 주의</li><li>가짜 와이파이(비슷한 이름)로 유인</li><li>금융·로그인은 공용망에서 자제</li></ul></div>'+
  '<div class="card formula"><h3>안전하게</h3><ul><li>중요한 거래는 <b>데이터(LTE/5G)</b>로</li><li>자동 연결 끄기, 쓴 뒤 \'연결 해제\'</li><li>주소창이 <b>https</b>인지 확인</li></ul></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털 · 정보 제공 목적<br>공식 제공처가 불분명한 와이파이는 피하세요.")
 ),
 info2: page(
  '<span class="eyebrow">디지털 · 기기 보안</span>'+
  '<h1>기기 설정도 <span class="hl">점검</span></h1>'+
  '<div class="sub">작은 설정이 보안을 높여요.</div>'+
  '<div class="cards">'+
  '<div class="card"><h3>권장 설정</h3><ul><li>화면 잠금(지문·PIN) 꼭 설정</li><li>블루투스·파일공유는 쓸 때만 켜기</li><li>OS·보안 업데이트 최신 유지</li></ul></div>'+
  '<div class="card gray"><h3>알아두기</h3><p>공용 USB 충전기(공공장소)로 데이터가 빠져나갈 수 있어, \'충전 전용\' 케이블·보조배터리를 쓰는 것이 더 안전합니다.</p></div>'+
  '</div>'+
  foot("출처 : 알고살자 디지털<br>이상 징후가 보이면 비밀번호를 바꾸세요.")
 )
});
