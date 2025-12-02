import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import SingleEventCard from './SingleEventCard';
import NewsLoader from './NewsLoader';
import { getMedicalEvents } from '../actions/events';
import { Mixpanel } from '../mixpanel';
import '../componentcss/eventscard.css';

const MIN_REGISTERED = 1;

const EventsCard = () => {
  const [showAllRegisteredEvents, setShowAll] = useState(false);
  const { isLoadingList, eventsObject } = useSelector(
    store => store.eventReducer
  );
  const dispatch = useDispatch();

  const eventsList = Object.values(eventsObject).filter(
    event => event.is_event_open
  );
  const registeredEvents = eventsList.filter(event => event.is_registered);
  const restEvents = eventsList.filter(event => !event.is_registered);

  useEffect(() => {
    dispatch(getMedicalEvents());
    Mixpanel.track('WebOfflineEvent', {
      action: 'evenlist_page_shown',
    });
  }, []);

  useEffect(() => {
    if (isLoadingList === false) {
      setShowAll(
        restEvents.length === 0 || registeredEvents.length < MIN_REGISTERED
      );
    }
  }, [isLoadingList]);

  let registeredEventsDisplay = [];

  if (registeredEvents.length > MIN_REGISTERED && !showAllRegisteredEvents) {
    registeredEventsDisplay = [...registeredEvents.slice(0, MIN_REGISTERED)];
  } else {
    registeredEventsDisplay = [...registeredEvents];
  }

  if (registeredEventsDisplay.length > 0 || restEvents.length > 0) {
    return (
      <div className="events-card-container">
        {registeredEvents.length > 0 && (
          <div className="registered-events-container">
            <p className="registered-events-text">Registered Events</p>

            {registeredEventsDisplay.map(registeredEvent => (
              <SingleEventCard
                key={registeredEvent.id}
                {...registeredEvent}
                isRegisteredEvent
              />
            ))}

            {!showAllRegisteredEvents &&
              registeredEvents.length > MIN_REGISTERED && (
                <section className="see-all-event-container">
                  <button
                    type="button"
                    className="see-all-event-text"
                    onClick={() => setShowAll(true)}
                  >
                    SEE All REGISTERED EVENTS
                  </button>
                </section>
              )}
          </div>
        )}
        {restEvents.length > 0 && (
          <div
            className={
              registeredEvents.length > 0
                ? 'other-events-container margin_top_20'
                : 'other-events-container'
            }
          >
            <p className="other-events-text">EVENTS YOU MAY LIKE</p>

            {restEvents.map(event => (
              <SingleEventCard key={event.id} {...event} />
            ))}
          </div>
        )}
      </div>
    );
  }

  if (isLoadingList) {
    return (
      <div style={{ marginTop: '30px' }}>
        <NewsLoader />
      </div>
    );
  }

  return (
    <div className="empty-event">
      <h1 style={{ textAlign: 'center' }}>No events found</h1>
    </div>
  );
};

export default EventsCard;
