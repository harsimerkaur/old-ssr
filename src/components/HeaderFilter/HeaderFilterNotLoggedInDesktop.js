import React from 'react';
import SearchTags from '../SearchTags';
import { Mixpanel } from '../../mixpanel';

const HeaderFilterNotLoggedInDesktop = () => {
  function closingSearch(source = '') {
    Mixpanel.track('WebSearchTags', {
      action: 'close',
      source,
    });
  }
  return (
    <SearchTags
      viewType="horizontal"
      closeSearch={source => closingSearch(source)}
    />
  );
};

export default HeaderFilterNotLoggedInDesktop;
