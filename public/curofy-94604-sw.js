importScripts('https://www.gstatic.com/firebasejs/7.11.0/firebase-app.js');
importScripts(
  'https://www.gstatic.com/firebasejs/7.11.0/firebase-messaging.js'
);

// Initialize the Firebase app in the service worker by passing in the
// messagingSenderId.
firebase.initializeApp({
  apiKey: 'AIzaSyAm8MVkRohP_M5VuPY83AxxCqYfA278suI',
  authDomain: 'curofy-staging-eaab6.firebaseapp.com',
  databaseURL: 'https://curofy-staging-eaab6.firebaseio.com',
  projectId: 'curofy-staging-eaab6',
  storageBucket: 'curofy-staging-eaab6.appspot.com',
  messagingSenderId: '664090023288',
  appId: '1:664090023288:web:f8b83f9a296f0389b7648d',
  publicVapidKey:
    'BBTO65FZMm2LmBGduoljDxmfMtBsjYZlWNiU5hLWyuapkRLZutgjV3GBhah5DvuYuWrDA-gXvhIGINtVgYDsdik',
});

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.

// Retrieve an instance of Firebase Messaging so that it can handle background messages.
const messaging = firebase.messaging();

messaging.setBackgroundMessageHandler(function(payload) {
  // Customize notification here
  const notificationTitle = 'Background Message Title';
  const notificationOptions = {
    body: 'Background Message body.',
    icon: 'https://media.curofy.com/c_i_48x48.png',
  };

  return self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('[ServiceWorker] Activated');
});

self.addEventListener('fetch', event => {});

// only for push messages, either from console or a backend
self.addEventListener('push', function(event) {
  let title = '';
  let body = '';
  let click_action = '';
  try {
    ({ title, body, click_action } = event.data.json().notification);
  } catch (err) {
    title = 'Custom Push message';
    body = event.data.text();
  }

  const options = {
    body,
    icon: 'https://media.curofy.com/c_i_48x48.png',
    badge: 'https://media.curofy.com/c_i_48x48.png',
    click_action,
    data: {
      click_action,
    },
  };
  const notificationPromise = self.registration.showNotification(
    title,
    options
  );
  event.waitUntil(notificationPromise);
});
