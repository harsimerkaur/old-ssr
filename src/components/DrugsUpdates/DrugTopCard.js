import React, { Fragment, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import classnames from 'classnames';
import '../../componentcss/drugUpdates.css';
import ShareSmallIcon from '../icons/ShareSmallIcon';
import { unFollowUserAction, followUserAction } from '../../actions/discussion';
import LoaderPlaceholder from '../LoaderPlaceholder';
import DrugUpdatesHeaderMobile from './DrugUpdatesHeaderMobile';
import { useIsMobile } from '../../actions/VerifyMobileAction';

const DrugTopCard = () => {
  const dispatch = useDispatch();
  const {
    drugTopCardData,
    userHash,
    discussionActionType,
    feedOpenedFromWeb,
  } = useSelector(store => store.discussionReducer);
  const { location } = useSelector(store => store.router);
  const { pathname } = location;
  const { profile } = useSelector(store => store.authenticationReducer);
  const isMobileViewport = useIsMobile();
  const drugTopCardDetails = drugTopCardData.drug_top_card;
  const drugTopCardUserHash =
    drugTopCardDetails && userHash[drugTopCardData.drug_top_card.username];

  function followUser() {
    const followData = { uname: drugTopCardDetails.username };
    dispatch(followUserAction(followData));
  }

  function unFollowUser() {
    const unFollowData = {
      username1: profile.user.username,
      username2: drugTopCardDetails.username,
    };
    dispatch(unFollowUserAction(unFollowData));
  }

  const followAction = e => {
    e.stopPropagation();
    if (drugTopCardUserHash.is_following) {
      unFollowUser();
    } else {
      followUser();
    }
  };

  useEffect(() => {
    if (discussionActionType === 'USER_UNFOLLOWED') {
      drugTopCardDetails.no_followers -= 1;
    }
    if (discussionActionType === 'USER_FOLLOWED') {
      drugTopCardDetails.no_followers += 1;
    }
  }, [discussionActionType]);

  function shareOnWhatsappJSX() {
    if (feedOpenedFromWeb) {
      return (
        <a
          href={`https://api.whatsapp.com/send?text=${drugTopCardDetails.share_link}`}
          target="_blank"
          data-text={drugTopCardDetails.share_link}
          data-action="share/whatsapp/share"
          rel="noopener noreferrer"
          onClick={e => e.stopPropagation()}
        >
          SHARE
        </a>
      );
    }
    return (
      <a
        href={`route://general_share?text=${drugTopCardDetails.share_link}`}
        target="_self"
      >
        SHARE
      </a>
    );
  }
  return (
    <Fragment>
      {isMobileViewport && <DrugUpdatesHeaderMobile />}
      {drugTopCardDetails ? (
        <div
          className={classnames({
            'drug-top-card-wrapper': true,
            'expert-insights-card-wrapper': /expert-insights/.test(pathname),
          })}
        >
          <div className="drug-top-card-container">
            <div className="drug-top-card-head">
              <span>Managed by Curofy team</span>
            </div>
            <div className="drug-profile-details">
              <div className="drug-top-card-name-url">
                <h1 className="display-name">{drugTopCardDetails.fullname}</h1>
                <span className="drug-web-url">Curofy.com{pathname}</span>
              </div>
              <div className="drug-card-content">
                <h2 className="drug-card-tag-line">
                  {drugTopCardDetails.tag_line}
                </h2>
                {drugTopCardUserHash.no_followers && (
                  <span className="doctor-following-count">
                    {drugTopCardUserHash.no_followers} doctors following
                  </span>
                )}
              </div>
              <div className="drug-card-actions">
                <button
                  onClick={e => {
                    followAction(e);
                  }}
                  type="button"
                  className="follow-btn"
                >
                  {drugTopCardUserHash.is_following ? 'FOLLOWING' : 'FOLLOW'}
                  {drugTopCardUserHash.no_followers &&
                    ` (${drugTopCardUserHash.no_followers})`}
                </button>
                <button type="button" className="share-btn">
                  <ShareSmallIcon classNames="share-drup-news" />
                  {shareOnWhatsappJSX()}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <LoaderPlaceholder />
      )}
    </Fragment>
  );
};

export default DrugTopCard;
