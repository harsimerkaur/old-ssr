import React, { Fragment, useEffect, useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import Dropdown from './icons/Dropdown';
import collegeList from '../constants/CollegeList';
import { Mixpanel } from '../mixpanel';
import '../componentcss/searchcollegefriend.css';

const LoginPopup = Loadable({
  loader: () =>
    import(/* webpackChunkName: "loginpopup" */ './Onboarding/LoginPopup'),
  loading: () => null,
  modules: ['./Onboarding/LoginPopup'],
  webpack: () => [require.resolveWeak('./Onboarding/LoginPopup')],
});

const initialState = {
  collegeList,
  updatedList: collegeList,
  updatedListEmpty: false,
  collegeListVisible: 0,
  SearchPlaceholder: '',
  ChoosePlacehoder: 'Choose College',
  collegeId: '',
  loginPopupTitle: '',
  redirectUrl: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_POPUP':
      return {
        ...state,
        loginPopupTitle: action.loginPopupTitle,
        redirectUrl: action.redirectUrl,
      };
    case 'SHOW_INDEX_2':
      return {
        ...state,
        collegeListVisible: 2,
        updatedListEmpty: false,
        updatedList: state.collegeList,
        SearchPlaceholder: '',
      };
    case 'SHOW_INDEX_1':
      return {
        ...state,
        collegeListVisible: 1,
        updatedListEmpty: false,
        updatedList: state.collegeList,
        SearchPlaceholder: '',
        ChoosePlacehoder: 'Choose College',
      };
    case 'INPUT_CHANGE_LIST_NOT_EMPTY':
      return {
        ...state,
        SearchPlaceholder: action.SearchPlaceholder,
        updatedList: action.updatedList,
        updatedListEmpty: false,
      };
    case 'INPUT_CHANGE_LIST_EMPTY':
      return {
        ...state,
        SearchPlaceholder: action.SearchPlaceholder,
        updatedListEmpty: true,
      };
    case 'SELECT_LIST_1':
      return {
        ...state,
        SearchPlaceholder: action.item.name,
        collegeId: action.item.id,
        collegeListVisible: 0,
      };
    case 'SELECT_LIST_2':
      return {
        ...state,
        ChoosePlacehoder: action.item.name,
        collegeId: action.item.id,
        collegeListVisible: 0,
      };
    case 'HIDE':
      return {
        ...state,
        collegeListVisible: 0,
      };
    default:
      return state;
  }
}

const SearchCollegeFriend = () => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  const [state, redDispatch] = useReducer(reducer, initialState);
  const {
    collegeListVisible,
    ChoosePlacehoder,
    SearchPlaceholder,
    redirectUrl,
    loginPopupTitle,
    updatedListEmpty,
    updatedList,
  } = state;

  useEffect(() => {
    Mixpanel.track('WebCollegeFriendSearch', {
      page: 'college_find',
      action: 'shown',
    });
  }, []);

  function mixpanelEvent() {
    Mixpanel.track('WebCollegeFriendSearch', {
      action: 'click',
      button_click: 'find',
    });
  }

  function select(item) {
    if (collegeListVisible === 1) {
      redDispatch({
        type: 'SELECT_LIST_1',
        item,
      });
      Mixpanel.track('WebCollegeFriendSearch', {
        type: 'search',
      });
    } else if (collegeListVisible === 2) {
      redDispatch({
        type: 'SELECT_LIST_2',
        item,
      });
      Mixpanel.track('WebCollegeFriendSearch', {
        type: 'choose',
      });
    }
  }

  function togglePopup(flag = '', cId = '') {
    if (OtpVerified) {
      mixpanelEvent();
      dispatch(
        push({
          pathname: '/friends-found',
          search: `?institute_id=${cId}`,
        })
      );
    } else {
      redDispatch({
        type: 'TOGGLE_POPUP',
        loginPopupTitle: flag.toLowerCase(),
        redirectUrl: `/friends-found?institute_id=${cId}`,
      });
      if (flag !== '') {
        mixpanelEvent();
      }
    }
  }

  function findButtonClick() {
    const { collegeId } = state;
    if (collegeId !== '') {
      togglePopup('find college friends', collegeId);
    } else {
      alert('Select Input First');
    }
  }

  function hide(e) {
    if (e.target.tagName.toLowerCase() !== 'input') {
      redDispatch({
        type: 'HIDE',
      });
    }
    document.removeEventListener('click', hide);
  }

  function show(index) {
    if (index === 2) {
      redDispatch({
        type: 'SHOW_INDEX_2',
      });
    } else if (index === 1) {
      redDispatch({
        type: 'SHOW_INDEX_1',
      });
    }
    if (window.innerWidth <= 470) {
      setTimeout(() => {
        window.scrollTo(0, 170);
      }, 2);
    }
    document.addEventListener('click', hide);
  }

  function inputValueChange(e) {
    const inputValue = e.target.value;
    const updatedListvar = collegeList.filter(item => {
      for (const tag of item.tags) {
        if (tag.length >= inputValue.length) {
          if (tag.toLowerCase().includes(inputValue.toLowerCase())) {
            return item;
          }
        }
      }
    });
    if (updatedListvar.length !== 0) {
      redDispatch({
        type: 'INPUT_CHANGE_LIST_NOT_EMPTY',
        updatedList: updatedListvar,
        SearchPlaceholder: inputValue,
      });
    } else {
      redDispatch({
        type: 'INPUT_CHANGE_LIST_EMPTY',
        SearchPlaceholder: inputValue,
      });
    }
  }

  function renderListItems() {
    if (updatedListEmpty) {
      return (
        <div className="college-friend-tag-container">
          <div className="tag-name">No College Found</div>
        </div>
      );
    }
    return updatedList.map(tag => (
      <div
        className="college-friend-tag-container"
        onClick={() => select(tag)}
        key={tag.id}
        role="button"
      >
        <div className="tag-name">{tag.name}</div>
      </div>
    ));
  }

  return (
    <Fragment>
      <Helmet>
        <meta charSet="utf-8" />
        <title>See who from your college on Curofy</title>
        <meta
          name="description"
          content="Connect with them and discuss cases together"
        />
        <meta
          property="og:title"
          content="See who from your college on Curofy"
        />
        <meta
          property="og:description"
          content="Connect with them and discuss cases together"
        />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding search-college-friend">
        <div
          className="search-college-friend-container"
          id="search-college-friend-container"
        >
          <div className="search-college-friend-outer">
            <div className="search-freind-text">
              <h4>See who from your college on Curofy</h4>
              <p>Connect with them and discuss cases together</p>
            </div>
            <div id="search-college-friend-height-box" />
            <div className="search-college-outer">
              <div className="search-college-inner">
                <form className="search-college-form">
                  <span>
                    <i className="fa fa-search" />
                  </span>
                  <input
                    type="text"
                    className="search-college-input"
                    name="search-college"
                    placeholder="Search College"
                    value={SearchPlaceholder}
                    onClick={() => show(1)}
                    onChange={inputValueChange}
                    autoComplete="off"
                  />
                </form>
              </div>
            </div>

            {collegeListVisible === 1 && (
              <div className="college-friend-dropdown-list">
                <div className="college-friend-dropdown-outer">
                  {renderListItems()}
                </div>
              </div>
            )}

            <div className="college-search-or-block">
              <h4>OR</h4>
            </div>
            <div className="choose-college-outer">
              <form className="choose-college-form">
                <input
                  type="text"
                  className="choose-college-input"
                  name="choose-college"
                  placeholder={ChoosePlacehoder}
                  onClick={() => show(2)}
                  autoComplete="off"
                />
                <span
                  role="button"
                  className="choose-college-icon"
                  onClick={() => show(2)}
                >
                  <Dropdown />
                </span>
              </form>
            </div>
            {collegeListVisible === 2 && (
              <div className="college-friend-dropdown-list">
                <div className="college-friend-dropdown-outer">
                  {renderListItems()}
                </div>
              </div>
            )}
            <div className="search-college-button">
              <button
                type="button"
                className="search-button-box "
                onClick={findButtonClick}
              >
                FIND FRIENDS
              </button>
            </div>

            {loginPopupTitle.length > 0 && (
              <LoginPopup
                action={loginPopupTitle}
                togglePopup={() => togglePopup()}
                redirectionPath={redirectUrl}
              />
            )}
          </div>
        </div>
      </div>
    </Fragment>
  );
};
export default SearchCollegeFriend;
