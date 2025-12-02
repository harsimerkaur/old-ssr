import React, { useEffect, useReducer, useRef } from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import SearchPanel from './SearchPanel';
import SearchIcon from '../icons/SearchIcon';
import {
  useRecentSearches,
  useSearchTermChange,
  useSearchSuccess,
  useNoSearchResult,
  useScrollFetch,
} from './searchHooks';
import {
  useOutsideClick,
  useChangedWebPath,
  scrollPanelInitial,
  getLeftSideIcon,
  getEmptyType,
} from './helpers';
import { initialSearchResults } from '../../actions/search';
import { fixPage } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/searchterm.css';

const ArrowLeftIcon = styled.div`
  height: 1.2em;
  will-change: opacity;
  cursor: pointer;
  margin-right: 16px;
  border: 1px solid rgba(0, 0, 0, 0.4);
  border-width: 0 0 3px 3px;
  width: 0;
  line-height: 0;
  font-size: 0;
  padding: 4px;
  transform: rotate(45deg);
`;

const calculateRecentSearches = recentSearches => ({
  recentSearches,
  mainLoader: !(recentSearches && Object.keys(recentSearches).length > 0),
  isSearchOpen: true,
});

const initialState = {
  isSearchOpen: false,
  term: '',
  iconType: '',
  doctorResults: {},
  page: 0,
  canScrollFetch: false,
  pageLoader: false,
  recentSearches: {},
  mainLoader: true,
  emptyType: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'CHANGE_SEARCH_TERM': {
      const { payload } = action;
      return {
        ...state,
        term: payload,
        page: 0,
        emptyType: '',
        iconType: 'cross',
      };
    }
    case 'SET_ICON': {
      const isLoading = action.payload === 'loading';
      if (isLoading) {
        scrollPanelInitial();
      }
      return {
        ...state,
        iconType: action.payload,
        mainLoader: isLoading,
        doctorResults: isLoading ? {} : state.doctorResults,
      };
    }
    case 'RECENT_SEARCH_SUCCESS':
      scrollPanelInitial();
      return {
        ...initialState,
        recentSearches: action.payload,
        mainLoader: false,
        emptyType: '',
        pageLoader: false,
        isSearchOpen: true,
        term: state.term,
      };
    case 'TERM_SEARCH_SUCCESS':
      return {
        ...state,
        doctorResults: action.payload,
        iconType: 'cross',
        page: state.page + 1,
        canScrollFetch: true,
        pageLoader: false,
        emptyType: '',
        mainLoader: false,
      };
    case 'EMPTY_STORE_WITHOUT_TERM':
      return {
        ...initialState,
        term: action.payload,
        ...calculateRecentSearches(state.recentSearches),
      };
    case 'EMPTY_STORE':
      return {
        ...initialState,
        ...calculateRecentSearches(state.recentSearches),
        isSearchOpen: false,
      };
    case 'TOGGLE_API_CALL':
      return {
        ...state,
        canScrollFetch: action.payload,
        pageLoader: true,
        emptyType: '',
      };
    case 'SEARCH_NO_RESULT':
      return {
        ...state,
        canScrollFetch: false,
        iconType: 'cross',
        pageLoader: false,
        mainLoader: false,
        emptyType: getEmptyType(state),
      };
    case 'FOCUSSED_INPUT':
      return {
        ...initialState,
        ...calculateRecentSearches(state.recentSearches),
        isSearchOpen: action.payload,
      };
    default:
      return state;
  }
}

const SearchTerm = ({
  wrapperClassName = '',
  closeSearch = () => {},
  showTopPanel = false,
}) => {
  const [state, redDispatch] = useReducer(reducer, initialState);
  const didMountRef = useRef(false);
  const componentRef = useOutsideClick(
    redDispatch,
    closeSearch,
    state.isSearchOpen
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
    }
  }, []);

  // fixing the scrolling for app element when results panel is open
  useEffect(() => {
    if (state.isSearchOpen) {
      fixPage(true);
    } else {
      fixPage(false);
    }
  });

  useEffect(() => {
    if (wrapperClassName === 'search-mobile-open') {
      componentRef.current.querySelector('input').focus();
    }
  }, [wrapperClassName]);

  useRecentSearches(redDispatch, state.isSearchOpen, didMountRef.current);
  useSearchTermChange(state.term, redDispatch, state.isSearchOpen);
  useSearchSuccess(redDispatch);
  useNoSearchResult(redDispatch);
  useChangedWebPath(redDispatch, closeSearch);
  useScrollFetch(state, redDispatch);

  function handleTermChange(e) {
    redDispatch({ type: 'CHANGE_SEARCH_TERM', payload: e.target.value });
    dispatch(initialSearchResults());
  }

  function handleCrossClick(shouldClosePanel) {
    if (state.term.length === 0 || shouldClosePanel) {
      closeSearch();
      redDispatch({ type: 'EMPTY_STORE' });
    } else {
      redDispatch({ type: 'EMPTY_STORE_WITHOUT_TERM', payload: '' });
    }
    dispatch(initialSearchResults());
  }

  function handleInputFocus(payload) {
    if (state.term.length === 0) {
      Mixpanel.track('WebSearch', { action: 'icon_click' });
      redDispatch({ type: 'FOCUSSED_INPUT', payload });
    }
  }

  return (
    <div
      className={`search-term-component ${wrapperClassName}`}
      ref={componentRef}
    >
      <div className="search-input-with-icon">
        {showTopPanel && (
          <ArrowLeftIcon role="button" onClick={() => handleCrossClick(true)} />
        )}
        <div className="search-input-area">
          {state.isSearchOpen ? (
            getLeftSideIcon(state.iconType, () => handleCrossClick(false))
          ) : (
            <SearchIcon className="search-icon" />
          )}
          <input
            type="textbox"
            placeholder="Search for doctors ..."
            value={state.term}
            onChange={handleTermChange}
            onFocus={() => handleInputFocus(true)}
            className="search-input"
          />
        </div>
        {state.isSearchOpen && <SearchPanel state={state} />}
      </div>
    </div>
  );
};

export default SearchTerm;
