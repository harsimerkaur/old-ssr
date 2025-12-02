import React, { useReducer, useEffect } from 'react';
import { push } from 'connected-react-router';
import { useSelector, useDispatch } from 'react-redux';
import Cookies from 'js-cookie';
import HeaderFilterDropdown from '../HeaderFilterDropdown';
import SearchTerm from '../SearchTerm';
import SearchIcon from '../icons/SearchIcon';
import NotificationCounter from '../Header/NotificationCounter';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { changeFilter } from '../../actions/discussion';
import '../../componentcss/headerfilter.css';

const routesArray = ['cases', 'discussion', 'category'];

function getSpecialtySelected() {
  const selectedFilterInStorage = Cookies.get('selectedFilterName');
  if (selectedFilterInStorage) {
    return selectedFilterInStorage;
  }
  return 'Select Specialty';
}

function clipFilterName(value) {
  if (typeof value !== 'undefined') {
    if (value.length >= 25) {
      return value.substring(0, 25);
    }
    return value;
  }
  return 'Select Specialty';
}

const initialState = {
  specialtyDropdownVisible: false,
  specialtySelected: getSpecialtySelected(),
  isSearchOpen: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'SPECIALTY_SELECTED':
      return {
        ...state,
        specialtySelected: action.payload,
      };
    case 'LOADED_FILTERS':
      return {
        ...state,
        ...action.payload,
      };
    case 'SHOW_SPECIALTY_DROPDOWN':
      return {
        ...state,
        specialtyDropdownVisible: true,
      };
    case 'HIDE_SPECIALTY_DROPDOWN':
      return {
        ...state,
        specialtyDropdownVisible: false,
      };
    case 'CHANGE_SELECTED_FILTER':
      return {
        ...state,
        specialtySelected: action.payload,
        filterSelected: true,
      };
    case 'TOGGLE_SEARCH':
      return {
        ...state,
        isSearchOpen: action.payload,
      };
    default:
      return state;
  }
}

const HeaderFilterLoggedIn = ({ plateformCheck }) => {
  const [redState, redDispatch] = useReducer(reducer, initialState);
  const dispatch = useDispatch();
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const { flatFilters, selectedFilter } = useSelector(
    store => store.discussionReducer
  );
  const { location } = useSelector(store => store.router);
  const isMobileViewport = useIsMobile();

  const {
    isSearchOpen,
    specialtyDropdownVisible,
    specialtySelected,
  } = redState;

  function updateSelectedFilter() {
    flatFilters.forEach(eachFilter => {
      if (eachFilter.value === selectedFilter) {
        redDispatch({
          type: 'SPECIALTY_SELECTED',
          payload: eachFilter.label.toString(),
        });
      }
    });
  }

  function loadFilters() {
    const newSpecialtySelected = flatFilters.find(f => f.is_selected);
    if (newSpecialtySelected) {
      Cookies.set('selectedFilterName', newSpecialtySelected.label, {
        expires: 365,
      });
      redDispatch({
        type: 'LOADED_FILTERS',
        payload: {
          specialtySelected: newSpecialtySelected.label,
        },
      });
    }
  }

  useEffect(() => {
    updateSelectedFilter();
  }, []);

  useEffect(() => {
    updateSelectedFilter();
  }, [selectedFilter]);

  useEffect(() => {
    loadFilters();
  }, [flatFilters]);

  function show(event) {
    event.stopPropagation();
    const bodyAttributes = document.body;
    bodyAttributes.style.height = 700;
    bodyAttributes.style.overflow = 'hidden';
    redDispatch({
      type: 'SHOW_SPECIALTY_DROPDOWN',
    });
  }

  function hide() {
    const bodyAttributes = document.body;
    bodyAttributes.style.height = '';
    bodyAttributes.style.overflow = 'scroll';
    redDispatch({
      type: 'HIDE_SPECIALTY_DROPDOWN',
    });
  }

  function select(filtervalue) {
    const { label: name, value: specialtyFilterId } = filtervalue;
    redDispatch({
      type: 'CHANGE_SELECTED_FILTER',
      payload: clipFilterName(name),
    });
    const shouldRefreshDiscussions =
      location.pathname === '/' || location.pathname === '/home';
    if (
      routesArray.some(element => location.pathname.includes(element)) ||
      shouldRefreshDiscussions
    ) {
      dispatch(push('/home'));
    }
    dispatch(changeFilter(specialtyFilterId, shouldRefreshDiscussions, name));
  }

  function headerMiddleRender() {
    if (flatFilters.length > 0) {
      return (
        <div className="menu-header-specialty-search">
          <div className="specialty-dropdown-container">
            <div>
              <div role="button" style={{ cursor: 'pointer' }} onClick={show}>
                <p className="search-title">SPECIALTY</p>
                <div>
                  <p className="search-value">
                    {clipFilterName(specialtySelected)}&nbsp;
                  </p>
                  <i
                    className="fa fa-sort-desc click-icon"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  }

  function loginCurofy() {
    dispatch(push('/login'));
  }

  function searchFormobileCheck() {
    if (plateformCheck === 'desktop') {
      return null;
    }
    if (plateformCheck === 'mobile') {
      return (
        <div>
          {!OtpVerified && (
            <div className="curofy-login-wrap">
              <div role="button" className="curofy-login" onClick={loginCurofy}>
                <p>Login</p>
              </div>
            </div>
          )}
        </div>
      );
    }
  }

  function getSearchComponent() {
    if (!OtpVerified) {
      return null;
    }
    let extraProps = {};
    if (isMobileViewport) {
      extraProps = {
        wrapperClassName: isSearchOpen
          ? 'search-mobile-open'
          : 'search-mobile-close',
        showTopPanel: true,
        closeSearch: () =>
          redDispatch({ type: 'TOGGLE_SEARCH', payload: false }),
      };
    } else {
      extraProps = {
        wrapperClassName: 'search-desktop',
        showTopPanel: false,
      };
    }
    return <SearchTerm {...extraProps} />;
  }

  function logoFormobileCheck() {
    if (typeof window === 'undefined') {
      return null;
    }
    if (plateformCheck === 'desktop') {
      return null;
    }
    if (plateformCheck === 'mobile') {
      if (flatFilters.length > 0) {
        return null;
      }
      return (
        <div className="header-middle-logo">
          <img
            src="https://media.curofy.com/ic_logo_cross_landscape_positive.svg"
            alt="Roundglass Curofy Logo"
            style={{ width: '100%' }}
          />
        </div>
      );
    }
  }

  function getMobileSearchIcon() {
    if (!OtpVerified) {
      return null;
    }
    if (isMobileViewport) {
      return (
        <div
          role="presentation"
          onClick={() => redDispatch({ type: 'TOGGLE_SEARCH', payload: true })}
        >
          <SearchIcon className="search-icon-header" />
        </div>
      );
    }
    return null;
  }

  function getHeaderOrSearch() {
    return (
      <div className="menu-header-middle">
        {logoFormobileCheck()}
        {headerMiddleRender()}
        {specialtyDropdownVisible && (
          <HeaderFilterDropdown
            select={select}
            hideDropdown={hide}
            specialtySelected={specialtySelected}
          />
        )}
        <div className="header-search-notifications">
          {getMobileSearchIcon()}
          {OtpVerified ? (
            <NotificationCounter
              onClick={() => dispatch(push('/notification'))}
              extraClassName="visible-xs"
            />
          ) : (
            searchFormobileCheck()
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`filter-border-bottom ${
        OtpVerified ? 'logged-in-header' : 'not-logged-in-header'
      }`}
      data-scrolling={1}
    >
      {getHeaderOrSearch()}
      {getSearchComponent()}
    </div>
  );
};

export default HeaderFilterLoggedIn;
