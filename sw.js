/* 함께여행 서비스 워커: 홈 화면 설치(앱 바로가기) 조건을 맞추기 위한 최소 구성.
 * 캐시하지 않고 항상 네트워크로 요청합니다(데이터는 Apps Script에서 실시간으로 가져옴). */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request));
});
