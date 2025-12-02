/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { useHistory } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { sponsoredClickAction } from '../../actions/discussion';
import { routingLinks } from '../../helpers/routing';
import { Mixpanel } from '../../mixpanel';
import '../../componentcss/sponsorcardbuttons.css';

function parseUrl(url) {
  const { returnedUrl, external } = routingLinks(url);
  return { returnedUrl, external };
}

const SponsoreCardButtons = ({
  discussionId,
  buttons,
  bottomText,
  togglePopup,
  withBottomMargin,
  discussionReferenceLink,
}) => {
  const history = useHistory();
  const { OtpVerified } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();
  const { encryptedUserDetails } = useSelector(
    store => store.authenticationReducer
  );

  function modifyBtnRedirectionURL(url) {
    let newURL = url;
    if (url.includes('?')) {
      newURL = `${url}&u=${encryptedUserDetails}`;
    } else {
      newURL = `${url}?u=${encryptedUserDetails}`;
    }
    return newURL;
  }
  const doesBottomTextExist = bottomText.length > 0;

  function sponsoredButtonClick(event, actionUrl, buttonId, selectedState) {
    let deviceIdentifier = '';
    if (window) {
      deviceIdentifier = localStorage.getItem('device_id');
    }
    // event.stopPropagation();
    if (OtpVerified) {
      Mixpanel.track('WebSponsorCard', {
        action: 'button_click',
        button_id: buttonId,
        id: discussionId,
        state: selectedState,
      });
      const { returnedUrl, external } = parseUrl(actionUrl);

      if (external) {
        if (discussionReferenceLink) {
          let newReturnedUrl = returnedUrl.replace(
            'dc_rdid=',
            `dc_rdid${deviceIdentifier}`
          );
          if (discussionReferenceLink === 'docflix') {
            newReturnedUrl = modifyBtnRedirectionURL(newReturnedUrl);
          }
          window.open(newReturnedUrl);
        } else {
          window.open(returnedUrl);
        }
      } else {
        // event.stopPropagation();
        history.push(returnedUrl);
      }
      dispatch(
        sponsoredClickAction({
          discussion_id: discussionId,
          button_id: buttonId,
          state: selectedState,
        })
      );
    } else {
      event.preventDefault();
      togglePopup('unlock this feature');
    }
  }

  function renderbutton() {
    return buttons.map(button => (
      <div className="sponsor-buttons-all" key={button.button_id}>
        <div className="sponsor-card-button">
          {button.state === 'unselected' ? (
            <a
              role="link"
              className="sponsor-button-action"
              onClick={e =>
                sponsoredButtonClick(
                  e,
                  button.unselected.action,
                  button.button_id,
                  'unselected'
                )
              }
              // href={parseUrl(button.unselected.action)}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: button.unselected.style.color,
                backgroundColor: button.unselected.style['background-color'],
              }}
            >
              {button.unselected.text}
            </a>
          ) : (
            <a
              href={parseUrl(button.selected.action)}
              target="_blank"
              rel="noopener noreferrer"
              className="sponsor-button-action"
              onClick={e =>
                sponsoredButtonClick(
                  e,
                  button.unselected.action,
                  button.button_id,
                  'selected'
                )
              }
              style={{
                color: button.selected.style.color,
                backgroundColor: button.selected.style['background-color'],
              }}
            >
              {button.selected.text}
            </a>
          )}
        </div>
      </div>
    ));
  }

  let flag = false;
  buttons.forEach(obj => {
    const { action } = obj.selected;
    if (action.includes('http') || action.length === 0) {
      flag = true;
    }
  });
  if (flag) {
    return (
      <div
        role="button"
        className={`sponsor-buttons-all-div ${
          withBottomMargin ? 'discussion-bottom-padding' : ''
        }`}
        style={{
          flexDirection: doesBottomTextExist ? 'row' : 'row-reverse',
        }}
        onClick={e => e.stopPropagation()}
      >
        {doesBottomTextExist && (
          <p className="button-action-text">{bottomText}</p>
        )}
        {renderbutton()}
      </div>
    );
  }
  return null;
};

export default SponsoreCardButtons;
