/**
 * 우리 반 앱스토어 — 설정 파일
 * 게시판 주소: https://smarteducraft.github.io/appstore/
 *
 * 아래 두 값(API_URL, GOOGLE_CLIENT_ID)만 바꾸고 Commit changes 하면 돼요.
 * 구글 클라우드의 '승인된 JavaScript 원본'에는 https://smarteducraft.github.io 를 넣어야 해요. (끝에 /appstore 붙이지 않기)
 */
window.APP_CONFIG = {
  // ① 앱스 스크립트 웹 앱 주소 — 배포 후 나오는 https://script.google.com/macros/s/....../exec
  API_URL: 'https://script.google.com/macros/s/AKfycbzXPIpsNtMp9byA-3HiZhRqEahexeUZIoLAHwowRajLleEPVW4-0OKzURssqyDMrwYBaQ/exec',

  // ② 구글 클라우드 > Google 인증 플랫폼 > 클라이언트 에서 만든 클라이언트 ID
  //    (apps-script/Code.gs 의 GOOGLE_CLIENT_ID 와 똑같아야 해요)
  GOOGLE_CLIENT_ID: '1071416155552-cbm1l7gnddsn92veeemr2jhq6k0m3tt2.apps.googleusercontent.com',

  // (선택) 학교 계정 도메인 예) 'school.go.kr' → 로그인 창에서 학교 계정을 먼저 보여줘요
  HOSTED_DOMAIN: ''
};
