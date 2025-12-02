import React from 'react';
import SpinningLoader from './SpinningLoader';
import Empty from '../icons/Empty';
// import { Mixpanel } from '../../mixpanel';

const defaultCities = [
  'Delhi',
  'Mumbai',
  'Kolkata',
  'Chennai',
  'Bangalore',
  'Hyderabad',
  'Pune',
  'Kanpur',
  'Visakhapatnam',
  'Nagpur',
];

const defaultSpecialties = [
  'General Practice',
  'Dentistry',
  'Obstetrics & Gynecology',
  'Pediatrics',
  'General Surgery',
  'Dermatology',
  'Cardiology',
  'Otolaryngology (ENT)',
  'Neurosurgery',
  'Radiation Oncology',
  'Plastic Surgery',
];

function getDefaultDataForTag(tagType) {
  switch (tagType) {
    case 'city':
      return defaultCities.map(x => ({ name: x }));
    case 'specialty':
      return defaultSpecialties.map(x => ({ name: x }));
    default:
      return [];
  }
}

const SearchLoading = () => (
  <div className="search-results-loading">
    <SpinningLoader />
  </div>
);

function getSearchPanelData(results, handleTermClick) {
  return (
    <ul className="search-results-data">
      {results.map(eachResult => (
        <li
          role="presentation"
          className="search-result-data"
          key={eachResult.name}
          onClick={handleTermClick}
        >
          {eachResult.name}
        </li>
      ))}
    </ul>
  );
}

function getValidData(state = {}, handleTermClick) {
  if (state.iconType === 'loading') {
    return <SearchLoading />;
  }
  if (state.tagResults && Object.keys(state.tagResults).length > 0) {
    return getSearchPanelData(state.tagResults, handleTermClick);
  }
  if (
    state.terms &&
    state.terms[state.tagType] &&
    state.terms[state.tagType].length === 0
  ) {
    return getSearchPanelData(
      getDefaultDataForTag(state.tagType),
      handleTermClick
    );
  }
  return null;
}

function getMainPanelData(state, handleTermClick) {
  switch (state.emptyType) {
    case 'FIRST_EMPTY':
      return (
        <Empty
          title="No search results"
          subtitle="Your query didn't find any results"
        />
      );
    default:
      return getValidData(state, handleTermClick);
  }
}

const SearchPanel = ({ state, handleTermClick }) => {
  const classNames = `search-results-panel ${
    state.iconType === 'loading'
      ? 'search-results-panel-loading'
      : 'search-results-panel-different'
  }`;
  return (
    <div className={classNames}>{getMainPanelData(state, handleTermClick)}</div>
  );
};

export default SearchPanel;
