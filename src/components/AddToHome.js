import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Mixpanel } from '../mixpanel';
import '../componentcss/addcard.css';
import { hideAddtoHome } from '../actions/extras';
import CrossIcon from './CrossIcon';

const AddToHome = () => {
  const dispatch = useDispatch();
  function hideAddHome() {
    dispatch(hideAddtoHome());
  }

  function addtoHomeClick() {
    hideAddHome();
    Mixpanel.track('WebAddToHomeScreenCard', {
      action: 'click',
    });
    document.deferredPrompt.prompt();
    Mixpanel.track('WebChromeAddToHomeScreen', {
      action: 'shown',
    });
    document.deferredPrompt.userChoice.then(choiceResult => {
      const buttonClicked =
        choiceResult.outcome === 'accepted' ? 'allowed' : 'not_allowed';
      Mixpanel.track('WebChromeAddToHomeScreen', {
        action: 'click',
        button_click: buttonClicked,
      });
      document.deferredPrompt = null;
    });
  }

  const { showAddtoHome } = useSelector(store => store.extrasReducer);
  if (!showAddtoHome) {
    return null;
  }

  return (
    <div className="card-container add-to-home-card-container visible-xs">
      <div onClick={hideAddHome} className="close-add-to-home-icon">
        <CrossIcon />
      </div>
      <div
        className="logo-cover"
        style={{
          backgroundImage:
            'url("https://media.curofy.com/9084ba0ec0d054a6d6d05818a8195ef9.jpg")',
        }}
      />
      <div className="add_card">
        <p className="add-text">Add Curofy to your mobile home screen</p>
        <p className="add-sub-text">
          Add Curofy Website to your home screen and use it seamlessly like a
          mobile app. It will not take any extra space on your phone.
        </p>
        <button
          type="button"
          onClick={addtoHomeClick}
          className="add-btn-cover add-btn-text"
        >
          Add to home screen
        </button>
      </div>
    </div>
  );
};

export default AddToHome;
