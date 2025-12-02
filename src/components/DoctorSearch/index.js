import React, { useEffect, useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import DoctorSearchHelmet from './DoctorSearchHelmet';
import EmptyResults from '../CitySpecialty/EmptyResults';
import SearchBox from './SearchBox';
import MainResults from './MainResults';
import RightSideListings from '../CitySpecialty/RightSideListings';
import LoaderPlaceholder from '../LoaderPlaceholder';
import RightMostSideLoading from '../RightMostSideLoading';
import {
  useDoctorsResults,
  getParamsFromSearch,
  useDidUpdate,
} from './helpers';
import { getDoctorsForSearch, emptyDoctorsList } from '../../actions/doctors';
import { tryFn } from '../../helpers/helperFunctions';
import { Mixpanel } from '../../mixpanel';
import '../../stylesheets/cityspecialty.scss';
import '../../stylesheets/doctorsearch.scss';

const API_DATA_FORMAT = {
  view_title: '',
  data: [],
};

function calculateInitialState(page, searchData) {
  const showLoader = searchData.length === 0;
  return {
    showLoader,
    payloadData: {
      doctors: API_DATA_FORMAT,
    },
    page,
    canFetch: showLoader,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'SEARCH_DOCTORS_FOUND':
      return {
        ...state,
        showLoader: false,
        canFetch: true,
      };
    case 'SEARCH_DOCTORS_NOT_FOUND':
      return {
        ...state,
        showLoader: false,
      };
    case 'SET_LOADER':
      return {
        ...state,
        showLoader: true,
      };
    case 'TOGGLE_API_CALL':
      return {
        ...state,
        canFetch: action.payload,
      };
    case 'CHANGE_PAGE':
      return {
        ...state,
        page: action.payload,
        payloadData: API_DATA_FORMAT,
      };
    case 'NEW_SEARCH':
      return calculateInitialState(1, []);
    default:
      return state;
  }
}

const DoctorSearch = ({ location }) => {
  const [page, query] = getParamsFromSearch(location.search);
  const source = tryFn(() => location.state.source, 'direct');
  const { doctorSearch } = useSelector(store => store.doctorsReducer);
  const dispatch = useDispatch();

  const {
    doctors: searchedDoctors = API_DATA_FORMAT,
    sidebar_links: sidebarLinks = API_DATA_FORMAT,
    page_count: pageCount = 0,
    total_search_results: totalSearchResults = 0,
    page_title: pageTitle = '',
  } = doctorSearch;

  const [state, redDispatch] = useReducer(
    reducer,
    calculateInitialState(page, searchedDoctors.data)
  );

  function getDoctors(isNewSearch) {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    const pageValue = isNewSearch ? 1 : state.page;
    if (isNewSearch) {
      redDispatch({ type: 'NEW_SEARCH' });
    }
    if (isNewSearch || state.canFetch) {
      redDispatch({ type: 'TOGGLE_API_CALL', payload: false });
      redDispatch({ type: 'SET_LOADER' });
      dispatch(getDoctorsForSearch(query, pageValue));
    }
  }

  useDoctorsResults(redDispatch);
  useDidUpdate(query, getDoctors);

  useEffect(() => {
    getDoctors(false);
  }, [state.page]);

  useEffect(() => {
    Mixpanel.track('WebDoctorsSearchListing', {
      source,
      query,
      page,
    });
  }, [state.page, query]);

  useEffect(() => {
    return () => {
      dispatch(emptyDoctorsList());
    };
  }, []);

  function handlePageClick(data) {
    const nextPage = data.selected + 1;
    redDispatch({
      type: 'CHANGE_PAGE',
      payload: nextPage,
    });
    dispatch(
      push({
        pathname: '/doctor_search',
        search: `?query=${query}&page=${nextPage}`,
        state: { source: 'doctors-search-page-change' },
      })
    );
  }

  let helmetProps = {
    title: 'Search Doctors in India',
  };
  let middleComponent = null;
  let rightComponent = null;

  if (state.showLoader) {
    middleComponent = <LoaderPlaceholder />;
    rightComponent = <RightMostSideLoading />;
  } else if (searchedDoctors.data.length === 0) {
    middleComponent = <EmptyResults />;
  } else {
    if (query.length > 0) {
      helmetProps = {
        title: pageTitle,
      };
    }
    middleComponent = (
      <MainResults
        navigationLinks={[{ name: 'Search', route: '/doctor_search' }]}
        searchedDoctors={searchedDoctors}
        totalSearchResults={totalSearchResults}
        pageCount={pageCount}
        page={state.page}
        handlePageClick={handlePageClick}
        bookAppointmentSource="doctors-search-page"
        searchedTerm={query}
      />
    );
    rightComponent = (
      <RightSideListings {...sidebarLinks} source="doctors-search-page" />
    );
  }

  return (
    <div className="doctor-search-component">
      <DoctorSearchHelmet {...helmetProps} />
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding city-specialty-component">
        <SearchBox
          key={query}
          defaultValue={query.split('-').join(' ')}
          isButtonDisabled={state.showLoader}
        />
        {middleComponent}
      </div>
      <div className="col-xs-12 col-sm-12 col-md-4 col-lg-4 discussion-suggested">
        {rightComponent}
      </div>
    </div>
  );
};

export default DoctorSearch;
