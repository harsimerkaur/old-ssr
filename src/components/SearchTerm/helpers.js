import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  initialSearchResults,
  initialRecentSearches,
} from '../../actions/search';
import SearchIcon from '../icons/SearchIcon';
import CrossIcon from '../CrossIcon';
import SpinningLoader from './SpinningLoader';

export function useOutsideClick(redDispatch, closeSearch, isSearchOpen) {
  const componentRef = useRef();
  const dispatch = useDispatch();

  function handleClickOutside(e) {
    if (!componentRef.current.contains(e.target) && isSearchOpen) {
      redDispatch({ type: 'EMPTY_STORE' });
      dispatch(initialSearchResults());
      closeSearch();
    }
  }
  useEffect(() => {
    document.addEventListener('click', handleClickOutside, true);
    return () => {
      document.removeEventListener('click', handleClickOutside, true);
    };
  });
  return componentRef;
}

export function useChangedWebPath(redDispatch, closeSearch) {
  const { location } = useSelector(store => store.router);
  const dispatch = useDispatch();

  useEffect(() => {
    redDispatch({ type: 'EMPTY_STORE' });
    closeSearch();
    dispatch(initialSearchResults());
    dispatch(initialRecentSearches());
  }, [location.pathname]);
}

export function scrollPanelInitial() {
  const searchPanel = document.querySelector('.search-results-panel');
  if (searchPanel !== null) {
    if ('scrollTo' in HTMLElement.prototype) {
      searchPanel.scrollTo(0, 0);
    } else {
      searchPanel.scrollTop = 0;
      searchPanel.scrollLeft = 0;
    }
  }
}

export function getLeftSideIcon(iconType, handleCrossClick) {
  switch (iconType) {
    case 'cross':
      return (
        <span
          role="button"
          className="search-input-cross"
          onClick={handleCrossClick}
        >
          <CrossIcon />
        </span>
      );
    case 'loading':
      return (
        <span className="search-input-loading">
          <SpinningLoader />
        </span>
      );
    default:
      return <SearchIcon className="search-icon" />;
  }
}

export function getEmptyType({ term, page }) {
  if (term.length === 0) {
    return 'RECENT_EMPTY';
  }
  return page === 0 ? 'FIRST_EMPTY' : 'PAGE_EMPTY';
}
