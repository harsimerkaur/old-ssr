import { createStore, applyMiddleware, compose } from 'redux';
import Cookies from 'js-cookie';
import thunk from 'redux-thunk';
import { createBrowserHistory, createMemoryHistory } from 'history';
import { routerMiddleware } from 'connected-react-router';
import createRootReducer from './reducers';
import logger from './enhancers/monitorReducerEnhancer';
import { isServer } from './constants/AppConstants';

function createReduxStore(url = '/') {
  // Create a history depending on the environment
  const history = isServer
    ? createMemoryHistory({
        initialEntries: [url],
      })
    : createBrowserHistory();
  const enhancers = [];

  // Dev tools are helpful
  if (!isServer) {
    const { __REDUX_DEVTOOLS_EXTENSION__ } = window;
    if (typeof __REDUX_DEVTOOLS_EXTENSION__ === 'function') {
      enhancers.push(__REDUX_DEVTOOLS_EXTENSION__());
    }
  }

  const middleware = [thunk, routerMiddleware(history), logger];
  const composedEnhancers = compose(
    applyMiddleware(...middleware),
    ...enhancers
  );

  // Do we have preloaded state available? Great, save it.
  const initialState = !isServer ? window.__PRELOADED_STATE__ : {};

  // Delete it once we have it stored in a variable
  if (!isServer) {
    delete window.__PRELOADED_STATE__;
  }

  // const persistedState = loadState(initialState);
  const store = createStore(
    createRootReducer(history),
    initialState,
    composedEnhancers
  );
  store.subscribe(() => {
    const authData = Object.entries(store.getState().authenticationReducer);
    authData.forEach(([key, value]) => {
      Cookies.set(key, value, { expires: 365 });
    });
  });
  return {
    store,
    history,
  };
}

export default createReduxStore;
