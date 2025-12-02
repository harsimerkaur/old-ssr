import React from 'react';
import { Link } from 'react-router-dom';
import '../componentcss/single-event-card.css';

const SPLIT_COUNT = 200;

const SingleEventCard = ({
  name,
  image,
  description,
  datedString,
  city,
  state,
  id,
  registration_count,
  share_url,
  isRegisteredEvent,
}) => {
  const goToEventDetail = () =>
    `/medical-events/${id.toString()}-${name
      .replace(/[`~!@#$%^&*()_|+\-=?;:'",.<>\{\}\[\]\\\/]/gi, ' ')
      .trim()
      .replace(/\s/g, '-')}`;

  const getDescription = text => {
    if (text.length > SPLIT_COUNT) {
      return `${text.substring(0, SPLIT_COUNT)}...`;
    }
    return text;
  };

  const shareText = window.encodeURIComponent(
    `*Have a look at this event*\n${share_url}`
  );

  const whatsappShare = e => {
    e.preventDefault();
    window.open(`https://api.whatsapp.com/send?text=${shareText}`, '_blank');
  };

  return (
    <div className="padding_17px">
      <Link to={goToEventDetail()} className="event-card-container">
        {!isRegisteredEvent && (
          <div className="event-banner-cover">
            <img
              src={image}
              className="event-banner-small"
              alt={`Event banner for ${name} at ${city}`}
            />
          </div>
        )}
        <div className="details-cover">
          <div className="event-name-cover">
            <p className="event-name-top">{name}</p>
          </div>
          <div className="event-micro-detail-cover">
            <p className="event-micro-detail">
              {datedString} | {city}, {state}
            </p>
          </div>
          <div className="event-details-cover">
            <p className="event-details">{getDescription(description)}</p>
          </div>

          <div className="event-action-bar">
            <div data-text={shareText} className="share-text">
              <div className="interest-cover" onClick={whatsappShare}>
                <i className="fa fa-share share" aria-hidden="true" />
                SHARE
              </div>
            </div>
            <div className="total-attendents-text-container">
              <p className="total-attendents-text">
                {registration_count} People going
              </p>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

SingleEventCard.defaultProps = {
  isRegisteredEvent: false,
};

export default SingleEventCard;
