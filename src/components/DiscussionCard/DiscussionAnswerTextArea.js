import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import ProfilePic from '../ProfilePic';
import AnswerIcon from '../icons/AnswerIcon';

function getTextForFirefox(el) {
  // Taken from http://stackoverflow.com/a/3908094
  let text = '';
  if (typeof window !== 'undefined' && window.getSelection !== 'undefined') {
    const sel = window.getSelection();
    const tempRange = sel.getRangeAt(0);
    sel.removeAllRanges();
    const range = document.createRange();
    range.selectNodeContents(el);
    sel.addRange(range);
    text = sel.toString();
    sel.removeAllRanges();
    sel.addRange(tempRange);
  }
  return text;
}

function getText(element) {
  return element.innerText || getTextForFirefox(element);
}

function onPaste(event) {
  event.preventDefault();
  // event.clipboardData is undefined in IE
  if (event.clipboardData) {
    const text = event.clipboardData.getData('text');
    document.execCommand('insertText', false, text);
  } else if (typeof window !== 'undefined' && window.clipboardData) {
    const text = window.clipboardData.getData('Text');
    window
      .getSelection()
      .getRangeAt(0)
      .insertNode(document.createTextNode(text));
  }
}

const DiscussionAnswerTextArea = ({
  addAnswer = () => {},
  placeholderText,
  togglePopup,
  toggleAnswerTextBox = () => {},
}) => {
  const { OtpVerified, profile } = useSelector(
    store => store.authenticationReducer
  );

  const [value, setValue] = useState('');
  const answerBoxRef = useRef(null);
  const contentRef = useRef(null);

  let name = '';
  let profilePic = '';
  let alternateUsername = '';
  let userWebFullUrl = '';
  if (OtpVerified) {
    ({
      name,
      profile_pic: profilePic,
      alternate_username: alternateUsername,
      user_web_full_url: userWebFullUrl,
    } = profile.user);
  } else {
    name = 'Guest User';
    profilePic =
      'https://media.curofy.com/5b2d4a6aa30b0ce5f1021e66248984d3.jpg';
    alternateUsername = '';
    userWebFullUrl = '';
  }

  function iconClicked() {
    if (value.trim().length > 0) {
      addAnswer(value);
      contentRef.current.innerText = '';
      setValue('');
    }
  }

  useEffect(() => {
    function handleKeyboardPress(e) {
      // 13 is for enter
      if (e.keyCode === 13 && (e.metaKey || e.ctrlKey)) {
        iconClicked();
      }
    }
    answerBoxRef.current.addEventListener('keydown', handleKeyboardPress);
    return () => {
      answerBoxRef.current.removeEventListener('keydown', handleKeyboardPress);
    };
  });

  function getClassName() {
    return `discussion-reply-text-area${
      value === '' ? ' has-placeholder' : ''
    }`;
  }

  function onTextAreaChange(event) {
    setValue(getText(event.target));
  }

  function showPopup() {
    const isAnswer = placeholderText === 'Answer';
    const popupData = `add ${isAnswer ? 'an answer' : 'a reply'}`;
    togglePopup(popupData);
  }

  return (
    <div
      className={`discussion-add-answer-box ${placeholderText.toLowerCase()}-field`}
      ref={answerBoxRef}
    >
      <ProfilePic
        name={name}
        url={profilePic}
        alternateUsername={alternateUsername}
        userWebFullUrl={userWebFullUrl}
        propsForImageContainer={{
          className: 'user-profile-pic-div',
        }}
        propsForImage={{
          className: 'user-profile-pic',
          alt: 'User Profile Picture Answer Text Area',
        }}
        propsForNameContainer={{
          className: 'user-profile-pic-div-name',
          style: { textAlign: 'center' },
        }}
        propsForName={{
          className: 'user-profile-pic-name',
        }}
        commonProps={{
          onClick: e => !OtpVerified && e.preventDefault(),
        }}
      />
      <div className="discussion-reply-text-area-section">
        <span
          id="discussion-answer-textbox"
          role="textbox"
          ref={contentRef}
          contentEditable
          className={getClassName()}
          placeholder={`Add ${placeholderText}...`}
          onInput={onTextAreaChange}
          onKeyUp={onTextAreaChange}
          onPaste={onPaste}
          onClick={showPopup}
          onFocus={() => toggleAnswerTextBox(false)}
          onBlur={() => toggleAnswerTextBox(true)}
        />
        <div className="discussion-reply-icon" onClick={iconClicked}>
          <AnswerIcon />
        </div>
      </div>
    </div>
  );
};

export default DiscussionAnswerTextArea;
