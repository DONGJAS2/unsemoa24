# 운세모아24

2027 정미년 신년운세, 오늘의 운세, 12띠별 운세와 매월의 이야기를 읽을 수 있는 한국어 정적 사이트입니다.

## 실행과 배포

- Node.js 22 이상에서 `node work/check.cjs`로 달력과 콘텐츠를 검사합니다.
- `node work/build.cjs --preview`는 GitHub Pages용 `_site`를 생성합니다. 검색 제외 태그가 들어가며 광고 설정과 방문 통계는 포함하지 않습니다.
- `node work/build.cjs`는 정식 도메인 unsemoa24.com용 `public`을 생성합니다. `npx wrangler deploy`로 정적 파일을 올린 뒤 해당 Worker의 사용자 설정 도메인에서 주소를 연결합니다.
- 미리보기는 main 브랜치 변경 시 GitHub Actions에서 빌드하고 배포합니다. 정식 사이트와 미리보기의 주소는 work/build.cjs에서 지정합니다.

## 풀이 기준

한국 시간 오늘까지의 생일(1900~2027년)을 입력할 수 있습니다. 음력 1월 1일을 기준으로 띠를 정합니다. 생년월일을 양력 일련번호로 변환한 뒤 시간대 선택값과 함께 사용하여 창작 문안을 고릅니다. 오늘의 운세는 한국 날짜에 따라 순환합니다. 실제 사주 감정이나 예측 서비스가 아닙니다.

입력은 브라우저에서만 처리하며 결과 공유와 PNG 카드에는 생년월일과 시간 정보가 들어가지 않습니다. 정식 사이트의 운세 콘텐츠에만 Google 애드센스 스크립트를 넣습니다. 소개와 개인정보 안내, 미리보기에는 광고를 넣지 않습니다.

## 정식 사이트 설정

- `work/build.cjs`의 `measurementId`에 운세모아24의 GA4 측정 ID가 설정되어 있습니다. 미리보기와 다른 호스트에서는 통계를 실행하지 않습니다.
- 통계는 ‘동의’를 선택한 경우에만 시작합니다. 하단 ‘통계 쿠키 설정’에서 변경할 수 있습니다. 방문자는 거절해도 모든 기능을 이용할 수 있습니다.
- 입력 폼과 분리된 빈 프레임에서 페이지를 열 때 한 번만 `page_view`를 명시적으로 전송합니다. 페이지 제목과 대표 주소를 사용하며 검색 매개변수와 참조 주소, 운세 입력값, 결과는 포함하지 않습니다. Google 신호 데이터와 광고 개인 최적화도 사용하지 않도록 설정했습니다.
- GA4 관리에서 해당 웹 데이터 스트림의 [향상된 측정](https://support.google.com/analytics/answer/9216061?hl=ko)을 끄고 Google 태그의 자동 이벤트 감지 설정을 점검하세요. GA4 자체의 첫 방문, 세션 등의 기본 이벤트는 집계될 수 있습니다.
- 소유권 확인이 필요한 경우 `siteVerification`의 해당 항목에 메타 태그의 `content` 값만 넣고 다시 빌드합니다. 비워 둔 항목은 출력하지 않습니다.

## 출처

- 음력 데이터는 usingsky의 [KoreanLunarCalendar](https://github.com/usingsky/KoreanLunarCalendar)에서 1899~2028년 구간을 발췌했습니다. MIT 라이선스는 work/calendar.js에 포함했습니다.
- 설날 및 윤달 확인에는 한국천문연구원 [달력자료](https://astro.kasi.re.kr/kor/life/post/calendarData?year=2027)를 참고했습니다.
- 제목 글꼴은 Noto Serif CJK KR 일부 글자입니다. 출처와 라이선스는 site/font-license.txt에 있습니다.
