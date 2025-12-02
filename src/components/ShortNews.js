import React, { Fragment, useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { push } from 'connected-react-router';
import { Link } from 'react-router-dom';
import ReactPlayer from 'react-player';
import Loadable from 'react-loadable';
import LikedIcon from './icons/LikedIcon';
import LikeIcon from './icons/LikeIcon';
import ShareIcon from './icons/ShareIcon';
import { useIsMobile } from '../actions/VerifyMobileAction';
import { likeShortNews } from '../actions/discussion';
import { Mixpanel } from '../mixpanel';
import { routingLinks } from '../helpers/routing';
import '../componentcss/shortnews.css';

const Placeholder = ({ height = 0 }) => {
  const isMobileViewport = useIsMobile();
  const MAX_HEIGHT = isMobileViewport ? 250 : 300;
  return <div style={{ height: `${height === 0 ? MAX_HEIGHT : height}px` }} />;
};

const GalleryBox = Loadable({
  loader: () => import(/* webpackChunkName: "gallerybox" */ './GalleryBox'),
  loading: () => <Placeholder />,
  modules: ['./GalleryBox'],
  webpack: () => [require.resolveWeak('./GalleryBox')],
});

const LoginPopup = Loadable({
  loader: () =>
    import(/* webpackChunkName: "loginpopup" */ './Onboarding/LoginPopup'),
  loading: () => null,
  modules: ['./Onboarding/LoginPopup'],
  webpack: () => [require.resolveWeak('./Onboarding/LoginPopup')],
});

function stopEventHandlers(e) {
  e.stopPropagation();
  e.preventDefault();
}

function useMixpanelTracking() {
  useEffect(() => {
    Mixpanel.track('ShortNews', { action: 'shown' });
  }, []);
}

function useShortNewsLikingResponse(is_helpful, no_helpful) {
  const [isHelpful, setIsHelpful] = useState(is_helpful);
  const [noHelpful, setNoHelpful] = useState(no_helpful);

  useEffect(() => {
    setIsHelpful(is_helpful);
    setNoHelpful(no_helpful);
  }, [is_helpful, no_helpful]);

  return {
    isHelpful,
    noHelpful,
  };
}

const ShortNews = ({
  is_helpful: isHelpfulInitial,
  no_helpful: noHelpfulInitial,
  short_news_id: shortNewsId,
  header_button: headerButton,
  share_info: shareInfo = {},
  user,
  action,
  media,
  images,
  title,
  full_description: fullDescription,
}) => {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  const [showTitle, setShowTitle] = useState(true);
  const [loginPopupTitle, setLoginPopupTitle] = useState('');
  const [clicked, setClicked] = useState(false);
  const isMobileViewport = useIsMobile();

  const { isHelpful, noHelpful } = useShortNewsLikingResponse(
    isHelpfulInitial,
    noHelpfulInitial
  );
  useMixpanelTracking();

  function handleThisNewsClick() {
    Mixpanel.track('ShortNews', {
      action: 'click',
      route: 'newsId',
      news_id: shortNewsId,
    });
  }

  function handleViewAllClick(e) {
    stopEventHandlers(e);
    const { returnedUrl } = routingLinks(headerButton.action);
    dispatch(push(returnedUrl));
    Mixpanel.track('ShortNews', {
      action: 'click',
      route: 'newsList',
    });
  }

  function removeTitle() {
    setShowTitle(false);
    Mixpanel.track('ShortNews', {
      action: 'click',
      route: 'video',
    });
  }

  function togglePopup(flag) {
    setLoginPopupTitle(flag.toLowerCase());
  }

  function handleNewsLike(e) {
    stopEventHandlers(e);
    if (isHelpful === false) {
      setClicked(true);
    }
    if (OtpVerified) {
      dispatch(
        likeShortNews({
          id: shortNewsId,
          helpful: !isHelpful,
        })
      );
    } else {
      togglePopup('like a short news');
    }
    Mixpanel.track('ShortNews', {
      action: 'click',
      route: 'like',
      helpful: !isHelpful,
    });
  }

  function routeForWhatsappShare(e) {
    stopEventHandlers(e);
    window.open(
      `https://api.whatsapp.com/send?text=${shareInfo.whatsapp.text}`,
      '_blank'
    );
  }

  const cardWidth = isMobileViewport ? window.innerWidth : 600;
  const { returnedUrl, external } = routingLinks(action);
  const imageHeight = isMobileViewport ? 250 : 350;

  const linkChildrenJSX = (
    <Fragment>
      <div className="short-news-header">
        <div className="short-news-name">{user.name}</div>
        <div
          className="short-news-view-all"
          onClick={handleViewAllClick}
          role="button"
        >
          {headerButton.text}
        </div>
      </div>
      {media.length === 0 && images.length > 0 && (
        <div className="short-news-gallery-div">
          <div className="short-news-gallery">
            <GalleryBox
              images={images}
              maxGalleryWidth={cardWidth}
              canGoFullScreen={false}
              maxGalleryHeight={imageHeight}
            />
          </div>
          <div className="short-news-gradient" />
          <div className="short-news-title">{title}</div>
        </div>
      )}
      {media.length > 0 && (
        <div
          className="short-news-video"
          onClick={stopEventHandlers}
          role="presentation"
        >
          {media[0].map(mediaObject => {
            if (mediaObject.format === 1 || mediaObject.format === 4) {
              return (
                <ReactPlayer
                  key={mediaObject.id}
                  url={mediaObject.resource_url}
                  className="short-news-video-player"
                  light={mediaObject.placeholder_url}
                  controls
                  playing
                  onPlay={removeTitle}
                />
              );
            }
            return null;
          })}
          {showTitle && <div className="short-news-title-video">{title}</div>}
        </div>
      )}

      <div className="short-news-full-description">{fullDescription}</div>
      <div className="short-news-likes visible-xs">
        {noHelpful} Like{noHelpful > 1 ? 's' : ''}
      </div>
      <div className="short-news-action-div">
        <div className="short-news-action-div-2">
          <span
            onClick={handleNewsLike}
            className={`${isHelpful ? 'is-helpful' : 'is-not-helpful'}`}
            role="button"
          >
            {isHelpful ? (
              <LikedIcon
                classNames={`icon-margin-right ${
                  clicked ? 'animation-doing' : ''
                }`}
              />
            ) : (
              <LikeIcon classNames="icon-margin-right" />
            )}
            Like
          </span>
          {Object.keys(shareInfo).length > 0 && (
            <div
              data-text={shareInfo.whatsapp.text}
              data-action="share/whatsapp/share"
              onClick={routeForWhatsappShare}
              className="short-news-whatsapp"
              role="presentation"
            >
              <span>
                <ShareIcon classNames="icon-margin-right" />
                Share
              </span>
            </div>
          )}
        </div>
        <div className="short-news-likes hidden-xs">
          {noHelpful} Like{noHelpful > 1 ? 's' : ''}
        </div>
      </div>
      <div />
    </Fragment>
  );

  let linkJSX = null;
  if (external) {
    linkJSX = (
      <a
        href={returnedUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleThisNewsClick}
        className="short-news"
      >
        {linkChildrenJSX}
      </a>
    );
  } else {
    linkJSX = (
      <Link
        to={returnedUrl}
        onClick={handleThisNewsClick}
        className="short-news"
      >
        {linkChildrenJSX}
      </Link>
    );
  }

  return (
    <Fragment>
      {linkJSX}
      {!OtpVerified && loginPopupTitle !== '' && (
        <LoginPopup
          action={loginPopupTitle}
          togglePopup={() => togglePopup('')}
        />
      )}
    </Fragment>
  );
};

export default ShortNews;
