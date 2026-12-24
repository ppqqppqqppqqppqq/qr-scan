/* 새 주문 푸시를 받아 띄우는 부분 (12/21). 앱·브라우저 화면이 닫혀 있어도 휴대폰이 이 코드를 깨워 알림을 냄.
 * 소리·진동은 정하지 않음 → 휴대폰의 소리/진동/무음 상태와 알림 설정을 그대로 따름.
 * 화면을 저장하거나 요청을 가로채지 않으므로 스캐너 화면에는 영향이 없음 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || '새 주문', {
    body: d.body || '특장유상주문관리에서 확인하세요.', icon: 'icon.svg', tag: 'new-order', renotify: true, timestamp: Date.now()
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const ref = (self.registration.scope.match(/\/p\/([a-z0-9]+)\/$/) || [])[1] || '';
  e.waitUntil(self.clients.openWindow(new URL('push.html?go=' + ref, self.location.href).href));
});
