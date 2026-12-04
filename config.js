/**
 * 우리 반 앱스토어 — 설정 파일
 * 아래 두 값만 바꾸면 돼요. (README.md 의 설치 방법 참고)
 */
window.APP_CONFIG = {
  // ① 앱스 스크립트 웹 앱 주소 (배포 후 나오는 https://script.google.com/macros/s/.../exec)
  API_URL: 'https://script.google.com/macros/s/여기에_배포_ID/exec',

  // ② 구글 클라우드 콘솔에서 만든 OAuth 클라이언트 ID (Code.gs 의 값과 같아야 해요)
  GOOGLE_CLIENT_ID: '여기에_클라이언트_ID를_붙여_넣으세요.apps.googleusercontent.com',

  // (선택) 학교 계정 도메인을 넣으면 로그인 창에서 그 계정을 먼저 보여줘요. 예) 'school.go.kr'
  //        실제 차단은 Code.gs 의 ALLOWED_DOMAINS 가 해요.
  HOSTED_DOMAIN: ''
};
