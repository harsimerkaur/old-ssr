import React, { useEffect, Fragment } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Helmet } from 'react-helmet';
import Loadable from 'react-loadable';
import GenieComponent from './GenieComponent';
import GeniesLoading from './GeniesLoading';
import NotFoundBanner from '../NotFoundBanner';
import { getResourcesGenie } from '../../actions/genie';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import '../../componentcss/genie-component.css';

const Feedback = Loadable({
  loader: () => import(/* webpackChunkName: "feedback" */ '../Feedback'),
  loading: () => null,
  modules: ['../Feedback'],
  webpack: () => [require.resolveWeak('../Feedback')],
});

const GenieTab = () => {
  const dispatch = useDispatch();
  const {
    geniesList: resources,
    isLoading,
    errorMessage,
    isLoadingError,
  } = useSelector(store => store.genieReducer);
  const dataNotFound =
    isLoading === false && isLoadingError === false && resources.length === 0;
  const isMobileViewport = useIsMobile();

  useEffect(() => {
    if (resources.length === 0) {
      dispatch(getResourcesGenie());
    }
  }, []);

  function getComponentToRender() {
    if (dataNotFound) {
      return <NotFoundBanner title={errorMessage} />;
    }
    if (isLoading) {
      return <GeniesLoading />;
    }
    return resources.map(eachResource => (
      <GenieComponent key={eachResource.resource_title} {...eachResource} />
    ));
  }

  return (
    <Fragment>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Medical Tools & More | Curofy</title>
        <meta property="og:title" content="Medical Tools & More | Curofy" />
      </Helmet>
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        {getComponentToRender()}
      </div>
      <div className="hidden-xs col-sm-4 col-md-4 col-lg-4 discussion-feedback">
        {!isMobileViewport && <Feedback />}
      </div>
    </Fragment>
  );
};

export default GenieTab;
