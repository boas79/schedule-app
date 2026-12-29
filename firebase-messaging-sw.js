importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCE0xZdsLBxncjbm4agrZXHvqyB6vjAxps",
  authDomain: "my-schedule-app-519103.firebaseapp.com",
  projectId: "my-schedule-app-519103",
  storageBucket: "my-schedule-app-519103.firebasestorage.app",
  messagingSenderId: "85625361765",
  appId: "1:85625361765:web:9b0c9f1c0d656626363d8c"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || '통합 일정 관리';
  const body = (payload.notification && payload.notification.body) || '새로운 알림이 도착했습니다.';
  self.registration.showNotification(title, {
    body: body,
    icon: 'https://cdn-icons-png.flaticon.com/512/2693/2693507.png'
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('/');
    })
  );
});
