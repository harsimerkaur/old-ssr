// This optional code is used to register a service worker.
// register() is not called by default.

// This lets the app load faster on subsequent visits in production, and gives
// it offline capabilities. However, it also means that developers (and users)
// will only see deployed updates on subsequent visits to a page, after all the
// existing tabs open on the page have been closed, since previously cached
// resources are updated in the background.

// To learn more about the benefits of this model and instructions on how to
// opt-in, read https://bit.ly/CRA-PWA

import { initializeFirebaseonSWRegistration } from '../firebase';
import {
  getMobileOperatingSystem,
  androidVersion,
} from '../helpers/helperFunctions';
import { OPERATING_SYSTEM } from '../constants/AppConstants';

function startRegistering(config) {
  try {
    const swUrl = `${window.location.origin}/curofy-94604-sw.js`;
    navigator.serviceWorker.ready.then(
      navigator.serviceWorker
        .register(swUrl)
        .then(function(registration) {
          if (registration && typeof registration.update === 'function') {
            registration.update();
          }
          // Successful registration
          if (
            config.onRegistered &&
            typeof registration.onRegistered === 'function'
          ) {
            config.onRegistered();
          }
          // Disable firebase messaging for android version below 8.
          if (
            getMobileOperatingSystem() !== OPERATING_SYSTEM.ANDROID ||
            androidVersion() > 8
          ) {
            try {
              initializeFirebaseonSWRegistration(registration);
            } catch (error) {
              console.log(
                `API's required to use the firebase SDK not supported, error: ${error}`
              );
            }
          }
          if (config.onMessagingActivated) {
            config.onMessagingActivated();
          }
          console.log(
            'Hooray. Registration successful, scope is:',
            registration.scope
          );
        })
        .catch(function(err) {
          // Failed registration, service worker won’t be installed
          console.log(
            `Whoops. Service worker registration failed, error:`,
            err
          );
        })
    );

    navigator.serviceWorker.ready.then(
      navigator.serviceWorker.getRegistrations().then(function(registrations) {
        for (const registration of registrations) {
          if (registration.active !== null) {
            if (registration.active.scriptURL !== swUrl) {
              registration.unregister();
            }
          }
        }
      })
    );
  } catch (error) {
    console.log(
      `Something went wrong in service worker registration, error:${error}`
    );
  }
}

export function register(config = {}) {
  if ('serviceWorker' in navigator && navigator.cookieEnabled) {
    window.addEventListener('load', () => {
      startRegistering(config);
    });
  }
}

export function unregister() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(registration => {
      registration.unregister();
    });
  }
}
