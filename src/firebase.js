import Bugsnag from '@bugsnag/js';
import * as firebase from 'firebase/app';
// These imports load individual services into the firebase namespace.
import 'firebase/auth';
import 'firebase/database';
import 'firebase/messaging';

const { FIREBASE_CONFIG } = process.env;

const defaultFirebase = firebase.initializeApp(FIREBASE_CONFIG);

const fireDatabase = defaultFirebase.database();
const fireAuth = defaultFirebase.auth();

export function initializeFirebaseonSWRegistration(registration) {
  try {
    console.log('registration', registration);
    const messaging = defaultFirebase.messaging();
    messaging.useServiceWorker(registration);
    messaging.usePublicVapidKey(FIREBASE_CONFIG.publicVapidKey);
    messaging.onMessage(payload =>
      console.log('Firebase Message received. ', payload)
    );
    messaging.onTokenRefresh(() => {
      console.log('do token refresh');
    });
  } catch (error) {
    Bugsnag.notify(
      `Something went wrong while initializing firebase registeration, Error:${error}`
    );
  }
}

export { fireDatabase, fireAuth, defaultFirebase };
