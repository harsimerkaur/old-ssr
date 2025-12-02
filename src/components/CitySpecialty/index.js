import React, { Fragment, useEffect, useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import CitySpecHelmet from './CitySpecHelmet';
import UserProfileRightSide from '../UserProfileRightSide';
import EmptyResults from './EmptyResults';
import MainResults from './MainResults';
import CitySpecFAQ from './CitySpecFAQ';
import RightSideListings from './RightSideListings';
import FooterLinks from './FooterLinks';
import EConsultBanner from '../EConsultBanner';
import MainFeedLoading from '../MainFeedLoading';
import {
  getDoctorsCitySpecialty,
  emptyDoctorsList,
} from '../../actions/doctors';
import {
  useDoctorsResults,
  useDidUpdate,
  getCitySpecialtyFromRoute,
  formLinkFromSpecialtyCity,
  getPageFromSearch,
} from './helpers';
import { Mixpanel } from '../../mixpanel';
import '../../stylesheets/cityspecialty.scss';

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

const CitySpecialty = ({ match, location }) => {
  const page = getPageFromSearch(location.search);
  const [city, specialty, source] = getCitySpecialtyFromRoute(
    match.params,
    location.state
  );
  const { citySpecialty: citySpecialtyStoreData } = useSelector(
    store => store.doctorsReducer
  );
  const dispatch = useDispatch();

  const {
    doctors: searchedDoctors = API_DATA_FORMAT,
    suggested_doctors: suggestedDoctors = API_DATA_FORMAT,
    footer_links: footerLinks = API_DATA_FORMAT,
    sidebar_links: sidebarLinks = API_DATA_FORMAT,
    page_count: pageCount = 0,
    total_search_results: totalSearchResults = 0,
    navigation_links: navigationLinks = [],
  } = citySpecialtyStoreData;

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
      dispatch(getDoctorsCitySpecialty(city, specialty, pageValue));
    }
  }

  useDoctorsResults(redDispatch);
  useDidUpdate(city, specialty, getDoctors);

  useEffect(() => {
    getDoctors(false);
  }, [state.page]);

  useEffect(() => {
    Mixpanel.track('WebDoctorsListing', {
      source,
      city,
      specialty,
      page: state.page,
    });
  }, [state.page, city, specialty]);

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
    const citySpecialtyObject = {
      city,
      specialty,
    };
    const citySpecialtyRoute = formLinkFromSpecialtyCity(citySpecialtyObject);
    dispatch(
      push({
        pathname: `${citySpecialtyRoute}?page=${nextPage}`,
        state: {
          ...citySpecialtyObject,
          source: 'doctors-listing-page-change',
        },
      })
    );
  }

  if (state.showLoader) {
    return (
      <Fragment>
        <CitySpecHelmet />
        <MainFeedLoading extraClassName="city-specialty-component" />
      </Fragment>
    );
  }

  if (searchedDoctors.data.length === 0) {
    return (
      <Fragment>
        <CitySpecHelmet />
        <EmptyResults />
      </Fragment>
    );
  }

  return (
    <Fragment>
      <CitySpecHelmet
        title={searchedDoctors.view_title}
        helmetDoctorsCount={state.page === 1 ? searchedDoctors.data.length : 10}
      />
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding city-specialty-component">
        {/* TODO: Hidden for a few days. */}
        {/* <EConsultBanner /> */}
        <MainResults
          navigationLinks={navigationLinks}
          searchedDoctors={searchedDoctors}
          totalSearchResults={totalSearchResults}
          pageCount={pageCount}
          page={state.page}
          handlePageClick={handlePageClick}
          bookAppointmentSource="doctors-listing-page"
        />
        {city.length !== 0 && specialty.length !== 0 && (
          <CitySpecFAQ
            navigationLinks={navigationLinks}
            searchedDoctors={searchedDoctors}
            suggestions={suggestedDoctors}
          />
        )}
        {footerLinks.data.length > 0 && (
          <FooterLinks {...footerLinks} source="doctors-listing-footer" />
        )}
      </div>
      <div className="col-xs-12 col-sm-12 col-md-4 col-lg-4 discussion-suggested">
        <UserProfileRightSide
          suggestions={suggestedDoctors}
          followersDetails={API_DATA_FORMAT}
        />
        <RightSideListings {...sidebarLinks} source="doctors-listing-sidebar" />
      </div>
    </Fragment>
  );
};

export default CitySpecialty;
