import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';
import genieReducer from './genie';
import eventReducer from './events';
import extrasReducer from './extras';
import authenticationReducer from './authentication';
import notificationReducer from './notification';
import discussionReducer from './discussion';
import bookmarksReducer from './bookmarks';
import newsReducer from './news';
import doctorsReducer from './doctors';
import loginTasksReducer from './logintasks';
import quizReducer from './quiz';
import searchReducer from './search';

const createRootReducer = history =>
  combineReducers({
    authenticationReducer,
    discussionReducer,
    searchReducer,
    notificationReducer,
    newsReducer,
    doctorsReducer,
    quizReducer,
    loginTasksReducer,
    router: connectRouter(history),
    extrasReducer,
    bookmarksReducer,
    genieReducer,
    eventReducer,
  });

export default createRootReducer;
