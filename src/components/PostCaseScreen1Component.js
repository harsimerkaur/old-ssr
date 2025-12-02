import React, { Fragment, useEffect, useReducer } from 'react';
import { useDispatch } from 'react-redux';
import { go } from 'connected-react-router';
import { Helmet } from 'react-helmet';
import Editor from './Editor';
import { saveDiscussionDataAndGo } from '../actions/discussion';
import { Mixpanel } from '../mixpanel';
import '../componentcss/editor.css';
import '../componentcss/postcasefilter.css';
import '../componentcss/postcasemobile.css';

const initialState = {
  editorValue: '',
  imgSrc: [],
  imgUrls: [],
  displayError: false,
};

function reducer(state, action) {
  switch (action.type) {
    case 'REMOVE_IMAGE': {
      const { imgUrls: imageURLs, imgSrc: imageSource } = state;
      imageURLs.splice(imageURLs.indexOf(action.image), 1);
      imageSource.splice(action.index, 1);
      return {
        ...state,
        imgUrls: imageURLs,
        imgSrc: imageSource,
      };
    }
    case 'SET_DISPLAY_ERROR':
      return {
        ...state,
        displayError: action.payload,
      };
    case 'CHANGE_EDITOR_VALUE':
      return {
        ...state,
        displayError: false,
        editorValue: action.editorValue,
      };
    case 'ACCEPT_IMAGE': {
      return {
        ...state,
        imgSrc: action.imgSrc,
        imgUrls: action.imgUrls,
      };
    }
    case 'REMOVE_ALL_IMAGES': {
      return {
        ...state,
        imgUrls: [],
        imgSrc: [],
      };
    }
    default:
      return state;
  }
}

const PostCaseScreen1Component = () => {
  const dispatch = useDispatch();

  const [state, redDispatch] = useReducer(reducer, initialState);

  const { editorValue, imgSrc, imgUrls, displayError } = state;

  useEffect(() => {
    Mixpanel.track('NewsFeedScreenPost', { action: 'shown' });
    redDispatch({ type: 'REMOVE_ALL_IMAGES' }); // To refresh images on start discussion
  }, []);

  function removeImage(img, i) {
    redDispatch({
      type: 'REMOVE_IMAGE',
      image: img,
      index: i,
    });
  }

  function acceptImage(img) {
    const imgArray = imgSrc || [];
    const imageUrls = imgUrls || [];
    let assignSrc = '';
    for (let i = 0; i < img.target.files.length; i += 1) {
      const file = img.target.files[i];
      assignSrc = file;
      imgArray.push(assignSrc);
      const reader = new FileReader();
      reader.onloadend = e => {
        imageUrls.push(e.currentTarget.result);
        redDispatch({
          type: 'ACCEPT_IMAGE',
          imgSrc: imgArray,
          imgUrls: imageUrls,
        });
      };
      reader.readAsDataURL(file);
    }
    // Chrome bug!! reset the input to null
    img.target.value = null;
    Mixpanel.track('NewsFeedScreenPost', {
      action: 'image_attached',
      image_count: imgArray.length,
    });
  }

  function saveData() {
    if (editorValue.trim().length > 0) {
      dispatch(
        saveDiscussionDataAndGo({
          description: editorValue,
          imageUrls: imgSrc,
          imgSrc: imgUrls,
        })
      );
      redDispatch({
        type: 'SET_DISPLAY_ERROR',
        payload: false,
      });
    } else {
      redDispatch({
        type: 'SET_DISPLAY_ERROR',
        payload: true,
      });
    }
  }

  function getTextForFirefox(el) {
    // Taken from http://stackoverflow.com/a/3908094
    let text = '';
    if (typeof window.getSelection !== 'undefined') {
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

  function onEditorChange(event) {
    redDispatch({
      type: 'CHANGE_EDITOR_VALUE',
      editorValue: getText(event.target),
    });
  }

  function getClassName() {
    return `start-discussion-mobile${
      editorValue === '' ? ' has-placeholder' : ''
    }`;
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

  function goBack() {
    dispatch(go(-1));
  }

  return (
    <Fragment>
      <Helmet>
        <meta charSet="UTF-8" />
        <title>Share patient&apos;s History | Curofy</title>
        <meta property="og:title" content="Share patient's History | Curofy" />
      </Helmet>
      <div
        className="hidden-lg hidden-md case-post-mobile-container"
        style={{ height: '100%' }}
      >
        <div className="row reverse_row">
          <div className="col-xs-12 post_case_div">
            <div
              className="display_flex"
              style={{ justifyContent: 'space-between', padding: '2%' }}
            >
              <div>
                <h6 className="post_a_case">
                  <img
                    src="https://media.curofy.com/7e3075cc4f962eb5f6841be70d51e2c9.jpg"
                    className="post_back_image"
                    onClick={goBack}
                    alt="Back button Curofy Post Discussion"
                    role="presentation"
                  />{' '}
                  &nbsp; &nbsp; Post a Case
                </h6>
              </div>
              <div className="next_button_2_wrapper">
                {' '}
                <button
                  className="next_button_2"
                  type="button"
                  onClick={saveData}
                >
                  NEXT
                </button>
              </div>
            </div>
          </div>
          {imgSrc.length > 10 && (
            <div className="success">
              <small>You can select upto 10 images in one case</small>
            </div>
          )}
          <div className="col-xs-12 nopadding">
            <div
              className={
                !displayError ? 'padding_20' : 'content_editor_red_v2_mobile'
              }
              style={{ paddingLeft: '20px' }}
            >
              <Editor
                onInput={onEditorChange}
                onKeyUp={onEditorChange}
                className={getClassName()}
                onPaste={onPaste}
                placeholder="Do provide relevant case history, patient profile, and your findings to help the Doctors provide an informed opinion."
              />
            </div>
            {displayError && (
              <p
                style={{ color: 'red', marginTop: '4px', paddingLeft: '24px' }}
              >
                Please Add Description
              </p>
            )}
          </div>
          <div className="col-xs-12 padding_20_new">
            {Array.from(imgUrls).map((image, i) => (
              <div style={{ display: 'inline-block' }} key={image}>
                <div style={{ position: 'relative' }}>
                  <img
                    src={image}
                    className="post_images"
                    alt="User attached media while posting discussion on Curofy"
                  />
                  <i
                    className="fa fa-times cross_image_mobile"
                    onClick={() => removeImage(image, i)}
                    role="button"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="col-xs-12 bottom_fixed">
            <div className="display_inline">
              <label className="fileContainer">
                <img
                  src="https://media.curofy.com/4c715f7a87fe120b472a57e1ea78353c.jpg"
                  className="image_icon_post_mobile"
                  alt="Curofy Discussion posting attach media option"
                />
                <form>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={acceptImage}
                  />
                </form>
              </label>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default PostCaseScreen1Component;
