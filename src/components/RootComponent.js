import React, { useEffect } from 'react';
import { Switch, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MainComponent from './MainComponent';
import { DiscussionComponent, HomePage, PageNotFound } from '../routes/lazy';
import { useIsMobile } from '../actions/VerifyMobileAction';
import rootRoutes from '../routes/rootRoutes';
import quizRoutes from '../routes/quizRoutes';
import { parseQueryParameter, getAPIHost } from '../helpers/helperFunctions';

function cacheQueryParser(query, projectCanonnicalAddr) {
  return query
    .split(projectCanonnicalAddr)
    .pop()
    .split('+')[0];
}

function getPageOrNotFound(location) {
  // TODO: Commented to check google webcache issue.
  // const queryObject = parseQueryParameter(location.search);
  // const projectCanonnicalAddr = getAPIHost();
  //
  // if (
  //   location.pathname === '/search' &&
  //   'q' in queryObject &&
  //   queryObject.q.indexOf('cache') === 0 &&
  //   queryObject.q.indexOf(projectCanonnicalAddr) > -1
  // ) {
  //   const replacer = cacheQueryParser(queryObject.q, projectCanonnicalAddr);
  //   return {
  //     ComponentRender: null,
  //     replacer,
  //   };
  // }
  return {
    ComponentRender: PageNotFound,
    replacer: null,
  };
}

/*
  TODO: forceupdate otp verified if required.
  Fallback:
  This conditional case shouldn't happen and is not desirable.
  But as per the previous code, we force update in this listener.

  When profile is updated, we should actually only ask for updates in the OtpVerified status
  as that is the only concern in the context and the component itself.
*/
const RootComponent = () => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const isMobileViewport = useIsMobile();

  const generateDeviceUUID = () => {
    import('device-uuid').then(module => {
      const uuid = new module.DeviceUUID().get();
      localStorage.setItem('device_id', uuid);
    });
  };

  useEffect(() => {
    console.log('navigator', navigator);
    if (navigator && window) {
      generateDeviceUUID();
    }
  }, []);
  function logicForHomeRoute() {
    if (OtpVerified) {
      return {
        component: DiscussionComponent,
      };
    }
    return {
      renderHeaderDesktop: false,
      renderHeaderMobile: false,
      renderFooter: false,
      renderSideProfile: false,
      component: HomePage,
    };
  }

  const typeOfAppClassName = `${
    isMobileViewport ? 'mobile' : 'desktop'
  }-viewport-app`;

  return (
    <div className={typeOfAppClassName}>
      <Switch>
        <Route
          exact
          path="/"
          render={() => <MainComponent {...logicForHomeRoute()} />}
        />
        {[...quizRoutes, ...rootRoutes].map(sRoute => (
          <Route
            key={sRoute.path}
            path={sRoute.path}
            render={props => {
              const { location, history } = props;
              if (sRoute.path === '/:alternate_username') {
                if (location.pathname.startsWith('/dr') === false) {
                  const { replacer, ComponentRender } = getPageOrNotFound(
                    location
                  );
                  if (ComponentRender) {
                    return <ComponentRender />;
                  }
                  // history.replace(replacer); // TODO: Commented to check google webcache issue.
                  return null;
                }
              }
              return <MainComponent {...props} {...sRoute} />;
            }}
          />
        ))}
      </Switch>
    </div>
  );
};

export default RootComponent;
