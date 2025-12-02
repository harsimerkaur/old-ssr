import React, { Fragment, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useDispatch, useSelector } from 'react-redux';
import { clearDiscussions, getDrugPageData } from '../actions/discussion';
import '../componentcss/diseaseFeed.css';
import '../componentcss/drugUpdates.css';
import { DISCUSSION_FEED_TYPE } from '../constants/AppConstants';
import { getAPIHost } from '../helpers/helperFunctions';
import PopulateDiscussion from './PopulateDiscussion';
import { Mixpanel } from '../mixpanel';

const DrugDiscussions = ({ history }) => {
  const dispatch = useDispatch();
  const { drugTopCardData } = useSelector(store => store.discussionReducer);
  const drugTopCardDetails = drugTopCardData.drug_top_card;
  function fetchDrugUpdates(params) {
    dispatch(getDrugPageData({ ...params }));
  }

  function emptyDiscussionsInStore() {
    dispatch(clearDiscussions(undefined, false));
  }

  // Clear discussions when navigating to route other than current route,
  // or discussion details.
  // Done to handle scrolling back to discussion detail opened.
  if (history) {
    history.listen(location => {
      if (
        !/discussion/.test(location.pathname) &&
        !/drug-updates/.test(location.pathname)
      ) {
        emptyDiscussionsInStore();
      }
    });
  }

  useEffect(() => {
    Mixpanel.track('DrugNewsScreen', {
      action: 'view',
      screen: 'drugNews',
    });
  }, []);

  function getDrugFeedJSX() {
    return (
      <Fragment>
        {Object.keys(drugTopCardData).length !== 0 && (
          <Helmet>
            <title>Drug News Updates</title>
            <meta name="description" content={drugTopCardDetails.tag_line} />
            <meta property="og:title" content={drugTopCardDetails.fullname} />
            <meta
              property="og:description"
              content={drugTopCardDetails.tag_line}
            />
            <meta property="og:url" content={`${getAPIHost()}/drug-updates`} />
            <link rel="canonical" href={`${getAPIHost()}/drug-updates`} />
          </Helmet>
        )}
        <div className="drugs-discussions-feed col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
          <PopulateDiscussion
            fetchDiscussions={fetchDrugUpdates}
            source="Drug-page"
            discussionFeedType={DISCUSSION_FEED_TYPE.DRUG_UPDATES}
            noMoreDiscussionsText="No more Drug Updates to show"
          />
        </div>
      </Fragment>
    );
  }

  return getDrugFeedJSX();
};

export default DrugDiscussions;
