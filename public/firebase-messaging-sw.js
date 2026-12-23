/* Firebase Cloud Messaging background service worker.
 * Config is passed through the registration query string so this file can stay public and static.
 */
importScripts('https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js');

const params = new URLSearchParams(self.location.search);
const config = {
  apiKey: params.get('apiKey') || '',
  authDomain: params.get('authDomain') || '',
  projectId: params.get('projectId') || '',
  storageBucket: params.get('storageBucket') || '',
  messagingSenderId: params.get('messagingSenderId') || '',
  appId: params.get('appId') || '',
};

if (config.apiKey && config.projectId && config.messagingSenderId && config.appId) {
  firebase.initializeApp(config);
  const messaging = firebase.messaging();
  messaging.onBackgroundMessage((payload) => {
    const title = (payload.notification && payload.notification.title) || (payload.data && payload.data.title) || 'Munshi reminder';
    const body = (payload.notification && payload.notification.body) || (payload.data && payload.data.body) || '';
    self.registration.showNotification(title, {
      body,
      icon: '/favicon-192x192.png',
      badge: '/favicon-48x48.png',
      tag: 'munshi-reminder',
    });
  });
}
