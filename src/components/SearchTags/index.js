import React, { useEffect, useReducer, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import SearchPanel from './SearchPanel';
import SearchIcon from '../icons/SearchIcon';
import Location from '../icons/Location';
import {
  useSearchTermChange,
  useSearchSuccess,
  useNoSearchResult,
} from './searchHooks';
import { useOutsideClick, scrollPanelInitial } from './helpers';
import { fixPage } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';
import { setSearchTag } from '../../actions/search';
import '../../componentcss/searchterm.css';
import '../../stylesheets/searchtags.scss';

const allInputTypes = ['specialty', 'city'];
const icons = [
  <SearchIcon className="specialty-icon" />,
  <Location className="location-icon" />,
];

function calculateInitialState(specialty = '', city = '') {
  return {
    isSearchOpen: false,
    terms: {
      specialty,
      city,
    },
    iconType: '',
    tagResults: [],
    emptyType: '',
    isSelection: false,
    tagType: 'specialty',
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'CHANGE_SEARCH_TERM':
      return {
        ...state,
        emptyType: '',
        iconType: 'cross',
        terms: {
          ...state.terms,
          [state.tagType]: action.payload,
        },
        isSearchOpen: true,
        isSelection: false,
      };
    case 'SET_ICON': {
      const isLoading = action.payload === 'loading';
      if (isLoading) {
        scrollPanelInitial();
      }
      return {
        ...state,
        iconType: action.payload,
        tagResults: isLoading ? [] : state.tagResults,
      };
    }
    case 'TERM_SEARCH_SUCCESS':
      return {
        ...state,
        tagResults: action.payload,
        iconType: 'cross',
        emptyType: '',
      };
    case 'EMPTY_STORE_WITHOUT_TERM':
      return {
        ...calculateInitialState(),
        tagType: state.tagType,
        terms: {
          ...state.terms,
          [state.tagType]: action.payload,
        },
        isSelection: state.isSelection,
        isSearchOpen: state.isSearchOpen,
      };
    case 'EMPTY_STORE':
      return {
        ...calculateInitialState(),
        isSearchOpen: false,
        terms: {
          ...state.terms,
          [state.tagType]: state.isSelection ? state.terms[state.tagType] : '',
        },
        isSelection: state.isSelection,
      };
    case 'SEARCH_NO_RESULT':
      return {
        ...state,
        iconType: 'cross',
        emptyType: action.payload,
      };
    case 'FOCUSSED_INPUT':
      return {
        ...calculateInitialState(),
        terms: state.terms,
        tagType: state.tagType,
        isSearchOpen: action.payload,
      };
    case 'CLICK_SEARCH_TERM':
      return {
        ...state,
        emptyType: '',
        iconType: 'cross',
        terms: {
          ...state.terms,
          [state.tagType]: action.payload,
        },
        isSearchOpen: false,
        isSelection: true,
      };
    case 'CHANGE_TAG_TYPE':
      return {
        ...calculateInitialState(),
        tagType: action.payload,
        terms: state.terms,
        isSearchOpen: state.isSearchOpen,
        tagResults: action.payload === state.tagType ? state.tagResults : [],
      };
    default:
      return state;
  }
}

const SearchTags = ({
  closeSearch = () => {},
  wrapperClassName = '',
  shouldAutoFocus = false,
  viewType = 'horizontal',
}) => {
  const { city, specialty } = useSelector(store => store.searchReducer);
  const [state, redDispatch] = useReducer(
    reducer,
    calculateInitialState(specialty, city)
  );
  const dispatch = useDispatch();

  const componentRef = useOutsideClick(
    redDispatch,
    closeSearch,
    state.isSearchOpen
  );

  useEffect(() => {
    if (shouldAutoFocus) {
      componentRef.current.querySelector('input').focus();
    }
    return () => {
      fixPage(false);
    };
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

  useSearchTermChange(
    state.terms[state.tagType],
    redDispatch,
    state.isSearchOpen,
    state.tagType
  );
  useSearchSuccess(redDispatch, state.tagType);
  useNoSearchResult(redDispatch);

  function dispatchTermChange(
    actionType,
    payload,
    searchStorePayload = payload
  ) {
    redDispatch({ type: actionType, payload });
    dispatch(setSearchTag(state.tagType, searchStorePayload));
  }

  function handleTermChange(e) {
    if (state.tagType === e.target.dataset.inputtype) {
      dispatchTermChange('CHANGE_SEARCH_TERM', e.target.value, '');
    }
  }

  function handleTermClick(e) {
    dispatchTermChange('CLICK_SEARCH_TERM', e.target.innerText);
    closeSearch('search-result-click');
  }

  function handleOnFocus(e) {
    const inputTagType = e.target.dataset.inputtype;
    redDispatch({ type: 'CHANGE_TAG_TYPE', payload: inputTagType });
    if (state.terms[inputTagType].length === 0) {
      redDispatch({ type: 'FOCUSSED_INPUT', payload: true });
    }
    Mixpanel.track('WebSearchTags', {
      action: `${inputTagType}-click`,
    });
  }

  return (
    <div
      className={`search-term-component ${wrapperClassName} search-tags-component search-tags-${viewType}`}
      ref={componentRef}
    >
      {allInputTypes.map((inp, index) => (
        <div className="search-tags-input-wrapper" key={inp}>
          {icons[index]}
          <input
            type="textbox"
            placeholder={`Search for ${inp}...`}
            value={state.terms[inp]}
            onChange={handleTermChange}
            className="search-input"
            data-inputtype={inp}
            onFocus={handleOnFocus}
            autoFocus={viewType === 'vertical' && index === 0}
          />
        </div>
      ))}
      {state.isSearchOpen && (
        <Fragment>
          {viewType === 'vertical' && (
            <div className="search-tags-results-header">
              Searching for results in {state.tagType}
            </div>
          )}
          <SearchPanel state={state} handleTermClick={handleTermClick} />
        </Fragment>
      )}
    </div>
  );
};

export default SearchTags;
