import React, { Fragment, useEffect, useState } from 'react';
import classnames from 'classnames';
import { connect } from 'react-redux';
import { useDispatch } from 'react-redux';
import { Mixpanel } from '../../mixpanel';
import { routingLinks } from '../../helpers/routing';
import { addSponsorAddUser, sponsorAdsAction } from '../../actions/discussion';

const DiscussionAds = ({
  viewedSponsorAdsIds,
  clickedSponsorAdsIds,
  sponsorAds = [],
  inViewport,
}) => {
  let sponsorAdElement = '';
  const dispatch = useDispatch();
  // const {clickedSponsorAdsIds, viewedSponsorAdsIds} = useSelector(store => store.discussionReducer);
  const { returnedUrl } = routingLinks(sponsorAds[0].route);
  const [sponsorAdIndex, setSponsorAdIndex] = useState(0);
  const [adRouteUrl, setAdUrl] = useState(returnedUrl);

  function adNotTracked(action) {
    if (action === sponsorAdsAction.CLICKED) {
      return (
        clickedSponsorAdsIds &&
        (!clickedSponsorAdsIds.length ||
          !clickedSponsorAdsIds.includes(sponsorAds[sponsorAdIndex].id))
      );
    }
    if (action === sponsorAdsAction.VIEWED) {
      return (
        viewedSponsorAdsIds &&
        (!viewedSponsorAdsIds.length ||
          !viewedSponsorAdsIds.includes(sponsorAds[sponsorAdIndex].id))
      );
    }
    return false;
  }

  /**
   * call API to add user impression on
   * Ads click and view
   */
  const trackAdImpressions = action => {
    if (adNotTracked(action)) {
      dispatch(addSponsorAddUser(sponsorAds[sponsorAdIndex].id, action));
    }
  };

  /**
   * update routing url in state.
   *
   */
  const updateAdRouteUrl = () => {
    const { returnedUrl: adUrl } = routingLinks(
      sponsorAds[sponsorAdIndex].route
    );
    setAdUrl(adUrl);
  };

  const adClicked = () => {
    trackAdImpressions(sponsorAdsAction.CLICKED);
  };

  useEffect(() => {
    Mixpanel.track('SponsoredAdBanner', {
      action: 'shown',
      id: sponsorAds[sponsorAdIndex].id,
      screen: 'comment_screen',
    });
  }, [viewedSponsorAdsIds]);

  useEffect(() => {
    Mixpanel.track('SponsoredAdBanner', {
      action: 'clicked',
      id: sponsorAds[sponsorAdIndex].id,
      screen: 'comment_screen',
    });
  }, [clickedSponsorAdsIds]);

  // sponsor Ad changed
  useEffect(() => {
    updateAdRouteUrl(sponsorAds[sponsorAdIndex], 'viewed');
    if (inViewport) {
      trackAdImpressions(sponsorAdsAction.VIEWED);
    }
  }, [sponsorAdIndex]);

  // Sponsor Ad in viewport changed
  useEffect(() => {
    if (inViewport) {
      trackAdImpressions(sponsorAdsAction.VIEWED);
    }
  }, [inViewport]);

  /**
   * change sponsor Ad
   * @param adIndex index of Ad in sponsorAds array
   */
  const setAd = adIndex => {
    setSponsorAdIndex(adIndex);
  };

  /**
   * Set sponsor ID index in state.
   */
  const updateAd = () => {
    setSponsorAdIndex(prevIndex => {
      if (prevIndex < sponsorAds.length - 1) {
        return prevIndex + 1;
      }
      return 0;
    });
  };

  return (
    <Fragment>
      <div id="discussion-ads-container" className="discussion-ads-container">
        <a onClick={adClicked} href={adRouteUrl}>
          <div className="discussion-ad-image">
            <img alt="Ad" src={sponsorAds[sponsorAdIndex].image} />
          </div>
        </a>
        <div className="slider-button-container">
          {sponsorAds.map((ad, index) => (
            // eslint-disable-next-line jsx-a11y/no-static-element-interactions
            <span
              onClick={() => setAd(index)}
              className={classnames({
                'slider-button': true,
                'slider-button-active': index === sponsorAdIndex,
              })}
              key={ad.id}
            >
              {' '}
            </span>
          ))}
        </div>
      </div>
    </Fragment>
  );
};

const mapStateToProps = ({ discussionReducer }) => {
  return {
    viewedSponsorAdsIds: discussionReducer.viewedSponsorAdsIds,
    clickedSponsorAdsIds: discussionReducer.clickedSponsorAdsIds,
  };
};

export default connect(mapStateToProps)(DiscussionAds);
