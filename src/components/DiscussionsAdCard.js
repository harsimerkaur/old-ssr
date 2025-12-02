import classnames from 'classnames';
import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useHistory } from 'react-router-dom';
import styled from 'styled-components';
import {
  sponsoredClickAction,
  updateDiscussionViewedFromFeed,
} from '../actions/discussion';
import { AD_UI_TYPE } from '../constants/AppConstants';
import { routingLinks } from '../helpers/routing';
import { getColor, mediaSizes } from '../styled/variables';
import ReadMore from './basics/ReadMore';
import ConditionalWrapper from './ConditionalWrapper';
import SponsoreCardButtons from './DiscussionCard/SponsoreCardButtons';

const AdCardContainer = styled.div`
  background: ${({ theme }) => getColor(theme).background.paper};
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  &.middle-ad-card-container {
    margin-top: 1rem;
    @media only screen and (max-width: ${mediaSizes.medium}) {
      margin: 0 0 0.5rem 0; !important;
      padding: 0 0 0.25rem 0; !important;
    }
  }
`;
const RightAdCard = styled.div`
  padding: 1rem;
`;
const RightAdContent = styled.div`
  margin-bottom: 1rem;
`;
const RightAdButtons = styled.div``;
const AdTitle = styled.div`
  font-weight: 600;
`;
const AdDescription = styled.div``;
const AdImageContainer = styled.div``;

const AdImage = styled.img`
  width: 100%;
`;

// Middle card CSS
const MiddleAdCard = styled.div`
  border: 1px solid #d8d8d8;
  border-radius: 4px;
  padding: 1rem;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding: 0.25rem; !important;
    border: none !important;
  }
`;
const MiddleAdContentContainer = styled.div`
  display: flex;
`;
const MiddleAdImageContainer = styled.div`
  flex-basis: 30%;
`;
const MiddleAdImage = styled.img`
  width: 100%;
  border-radius: 4px;
`;
const MiddleAdContent = styled.div`
  flex-basis: 70%;
  margin-left: 1rem;
`;
const SponsoredText = styled.div`
  font-weight: 500;
  color: #757678;
  font-size: 10px;
  margin-bottom: 0.75rem;
`;

const DiscussionAdCard = ({
  adUIType = AD_UI_TYPE.LARGE_IMAGE,
  ad,
  handleViewportIntersection,
  DCMTrackingEnable, // Send true for ads without webCarousal.
  discussionCardSelector,
}) => {
  const { SessionId: sessionId, UserName: userName } = useSelector(
    store => store.authenticationReducer
  ); //   const [ad, setAd] = useState({});

  const [sponsoredBtnActionUrl, setSponsoredBtnActionUrl] = useState();
  const [pixelUrl, setPixelUrl] = useState();
  const dispatch = useDispatch();
  const history = useHistory();
  const [inViewPort, setInViewport] = useState(false);
  let previousIntersectionRatio = 0.0;
  let deviceIdentifier = '';
  const { encryptedUserDetails } = useSelector(
    store => store.authenticationReducer
  );
  const handleIntersection = (entries, observer) => {
    entries.forEach(entry => {
      if (
        entry.isIntersecting &&
        entry.intersectionRatio > previousIntersectionRatio
      ) {
        setInViewport(true);
      } else {
        setInViewport(false);
      }

      previousIntersectionRatio = entry.intersectionRatio;
    });
  };
  const intersectionObserverHandle = () => {
    const options = {
      rootMargin: '0px',
      threshold: 1.0,
    };
    const observer = new IntersectionObserver(handleIntersection, options);
    const target = document.querySelector(
      `[data-role = ${discussionCardSelector}-${ad.discussion_id}]`
    );
    if (target) {
      observer.observe(target);
    }
  };

  useEffect(() => {
    if (inViewPort && handleViewportIntersection) {
      dispatch(
        updateDiscussionViewedFromFeed({ discussion_id: ad.discussion_id })
      );
    }
  }, [inViewPort]);

  useEffect(() => {
    intersectionObserverHandle();
    if (ad && ad.buttons && ad.buttons.length) {
      const buttonState = ad.buttons[0].state;
      const btnActionUrl = ad.buttons[0][buttonState].action;
      setSponsoredBtnActionUrl(btnActionUrl);
      if (
        DCMTrackingEnable &&
        ad.discussion_reference_link &&
        ad.discussion_reference_link.startsWith('http')
      ) {
        let dcmPixel = ad.discussion_reference_link; // We set discussion reference link through Admin panel
        if (dcmPixel) {
          dcmPixel = dcmPixel.replace('ord=[timestamp]', `ord=${Date.now()}`);
          dcmPixel = dcmPixel.replace(
            'dc_rdid=',
            `dc_rdid=${deviceIdentifier}`
          );
          setPixelUrl(dcmPixel);
        }
      }
    }
  }, [ad]);

  useEffect(() => {
    if (window) {
      deviceIdentifier = localStorage.getItem('device_id');
    }
    const filteredBtns = ad.buttons.filter(
      btn =>
        btn.unselected &&
        btn.unselected.action &&
        btn.unselected.style &&
        btn.unselected.action.startsWith('http') &&
        btn.unselected.style['background-color'] === '#009b86'
    );
    if (filteredBtns && filteredBtns.length) {
      setSponsoredBtnActionUrl(filteredBtns[0].unselected.action);
    }
  }, []);

  const modifyAdRedirectionURL = url => {
    let newURL = url;
    if (url.includes('?')) {
      newURL = `${url}&u=${encryptedUserDetails}`;
    } else {
      newURL = `${url}?u=${encryptedUserDetails}`;
    }
    return newURL;
  };

  const handleImageClick = () => {
    const { returnedUrl, external } = routingLinks(sponsoredBtnActionUrl);
    if (external) {
      if (ad.discussion_reference_link) {
        let newReturnedUrl = returnedUrl.replace(
          'dc_rdid=',
          `dc_rdid${deviceIdentifier}`
        );
        if (ad.discussion_reference_link === 'docflix') {
          newReturnedUrl = modifyAdRedirectionURL(newReturnedUrl);
        }
        window.open(newReturnedUrl);
      } else {
        window.open(returnedUrl);
      }
    } else {
      history.push(returnedUrl);
    }
    dispatch(
      sponsoredClickAction({
        discussion_id: ad.discussion_id,
        button_id: ad.buttons[0].button_id,
        state: ad.buttons[0].state,
      })
    );
  };

  function getDiscussionAdCardJSX() {
    switch (adUIType) {
      case AD_UI_TYPE.LARGE_IMAGE:
      default:
        return (
          <RightAdCard
            id={`ad-card-${ad.discussion_id}`}
            className="discussion-ad-card d-flex flex-column"
            data-role={
              discussionCardSelector
                ? `${discussionCardSelector}-${ad.discussion_id}`
                : ''
            }
          >
            <RightAdContent className="ad-content">
              <SponsoredText>Sponsored</SponsoredText>
              <AdTitle className="card-title">{ad.title}</AdTitle>
              <AdDescription className="card-desc">
                <ReadMore count={50}>{ad.full_description}</ReadMore>
              </AdDescription>
            </RightAdContent>
            {ad.images && ad.images.length ? (
              <ConditionalWrapper
                condition={sponsoredBtnActionUrl}
                wrapper={children => (
                  <Link
                    target="_blank"
                    to={{
                      pathname: `${sponsoredBtnActionUrl}`,
                    }}
                  >
                    {children}
                  </Link>
                )}
              >
                <AdImageContainer
                  onClick={handleImageClick}
                  className="image-container"
                >
                  <AdImage alt="ad" src={ad.images[0].url} />
                </AdImageContainer>
              </ConditionalWrapper>
            ) : null}
            {ad.buttons && ad.buttons.length ? (
              <RightAdButtons>
                <SponsoreCardButtons
                  discussionId={ad.discussion_id}
                  buttons={ad.buttons}
                  withBottomMargin={false}
                  bottomText={ad.bottom_text}
                  discussionReferenceLink={ad.discussion_reference_link}
                />
              </RightAdButtons>
            ) : null}
          </RightAdCard>
        );
      case AD_UI_TYPE.SMALL_IMAGE:
        return (
          <Fragment>
            <MiddleAdCard
              id={`ad-card-${ad.discussion_id}`}
              className="discussion-ad-card d-flex flex-column"
              data-role={
                discussionCardSelector
                  ? `${discussionCardSelector}-${ad.discussion_id}`
                  : ''
              }
            >
              <SponsoredText className="d-xl-none d-block">
                Sponsored
              </SponsoredText>
              <MiddleAdContentContainer>
                {ad.images && ad.images.length ? (
                  <Fragment>
                    <ConditionalWrapper
                      condition={sponsoredBtnActionUrl}
                      wrapper={children => (
                        <Link
                          target="_blank"
                          to={{
                            pathname: `${sponsoredBtnActionUrl}`,
                          }}
                        >
                          {children}
                        </Link>
                      )}
                    >
                      <MiddleAdImageContainer className="image-container d-flex flex-column">
                        <MiddleAdImage alt="ad" src={ad.images[0].url} />
                      </MiddleAdImageContainer>
                    </ConditionalWrapper>
                  </Fragment>
                ) : null}
                <MiddleAdContent className="ad-content">
                  <SponsoredText
                    className={classnames({
                      'd-xs-none': ad.images && ad.images.length,
                    })}
                  >
                    Sponsored
                  </SponsoredText>
                  <AdTitle className="card-title">{ad.title}</AdTitle>
                  <AdDescription className="card-desc">
                    <ReadMore count={50}>{ad.full_description}</ReadMore>
                  </AdDescription>
                </MiddleAdContent>
              </MiddleAdContentContainer>

              {ad.buttons && ad.buttons.length ? (
                <SponsoreCardButtons
                  discussionId={ad.discussion_id}
                  buttons={ad.buttons}
                  withBottomMargin={false}
                  bottomText={ad.bottom_text}
                  discussionReferenceLink={ad.discussion_reference_link}
                />
              ) : null}
            </MiddleAdCard>
          </Fragment>
        );
    }
  }
  if (ad && Object.keys(ad).length) {
    return (
      <AdCardContainer
        id="ad-container"
        className={classnames({
          'discussion-ad-card-container': true,
          'middle-ad-card-container': adUIType === AD_UI_TYPE.SMALL_IMAGE,
        })}
      >
        {ad.discussion_reference_link &&
        inViewPort &&
        DCMTrackingEnable &&
        pixelUrl ? (
          <img
            src={pixelUrl}
            border="0"
            height="1"
            width="1"
            alt="Advertisement"
          />
        ) : null}
        {getDiscussionAdCardJSX()}
      </AdCardContainer>
    );
  }
  return null;
};
export default DiscussionAdCard;
