import React, { Fragment, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { routingLinks } from '../../helpers/routing';

const SeeMore = ({ seeMoreButton }) => {
  const [buttonRouteUrl, setButtonRouteUrl] = useState('');
  const isMount = useRef(false);
  /**
   * update routing url in state.
   *
   */
  const updateButtonRouteUrl = () => {
    const { returnedUrl: seeMoreUrl } = routingLinks(seeMoreButton.action);
    setButtonRouteUrl(seeMoreUrl);
  };

  // use Ref when SSR is required.
  if (!isMount.current) {
    updateButtonRouteUrl();
    isMount.current = true;
  }

  return (
    <Fragment>
      <div className="see-more-container">
        <div className="see-more-wrapper">
          <Link to={buttonRouteUrl}>
            <span className="see-more-text">{seeMoreButton.text}</span>
          </Link>
        </div>
      </div>
    </Fragment>
  );
};
SeeMore.defaultProps = {
  seeMoreButton: {
    action: '',
    text: 'See more',
  },
};

export default SeeMore;
