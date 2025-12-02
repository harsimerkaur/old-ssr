import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import SearchTags from '../SearchTags';
import SearchIcon from '../icons/SearchIcon';
import CrossIcon from '../CrossIcon';
import { Mixpanel } from '../../mixpanel';
import '../../stylesheets/headerfilternotloggedinmobile.scss';

const HeaderFilterNotLoggedInMobile = () => {
  const [isSearchOpen, setSearchOpen] = useState(false);
  const dispatch = useDispatch();
  const { city, specialty } = useSelector(store => store.searchReducer);

  function handleFormSubmit(e) {
    e.preventDefault();
    e.stopPropagation();
    const cityReplacer = city || '';
    const specialtyReplacer = specialty || '';
    dispatch(push(`/doctors/${cityReplacer}/${specialtyReplacer}`));
  }

  function handleSearchClick(action, source = '') {
    Mixpanel.track('WebSearchTags', {
      action: action ? 'open' : 'close',
      source,
    });
    setSearchOpen(action);
  }

  return (
    <form
      className="header-filter-not-logged-in-mobile"
      onSubmit={handleFormSubmit}
    >
      <div
        role="presentation"
        className={`header-filter-not-logged-in-box ${
          isSearchOpen ? 'search-opened' : 'search-closed'
        }`}
        onClick={() => handleSearchClick(true, 'search-box')}
      >
        <SearchIcon className="header-filter-not-logged-in-search" />
        Search for Specialty and City
      </div>
      {isSearchOpen && (
        <div className="header-filter-not-logged-in-box-searches">
          <div className="header-filter-search-headers">
            <div className="header-filter-search-cross">
              <CrossIcon />
            </div>
            <div className="header-filter-search-title">Search</div>
          </div>
          <SearchTags
            viewType="vertical"
            closeSearch={source => handleSearchClick(false, source)}
          />
        </div>
      )}
    </form>
  );
};

export default HeaderFilterNotLoggedInMobile;
