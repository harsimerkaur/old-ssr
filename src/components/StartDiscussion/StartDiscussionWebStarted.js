import React, { useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
// import { WithContext as ReactTags } from 'react-tag-input';
import Dropdown from 'react-dropdown';
import Editor from '../Editor';
import TagInput from './TagInput';
import PenIcon from '../icons/PenIcon';
import { Mixpanel } from '../../mixpanel';
import {
  getSelectedFilter,
  getSuggestionsAsPerFilter,
  onPaste,
  getText,
} from './helpers';
import { postWholeDiscussion } from '../../actions/discussion';
import { toggleStartDiscussion } from '../../actions/extras';
import '../../componentcss/reacttags.css';
import '../../componentcss/dropdownlibrary.css';
import '../../componentcss/editor.css';

const tabLists = ['Allopathy', 'Alternative Medicine'];

function getInitialState(allFilters, profile) {
  const { userSpecialtyArray, parentTab } = getSelectedFilter(
    allFilters,
    profile
  );
  const userSpecialty = userSpecialtyArray[0];
  return {
    selectedTabIndex: tabLists.findIndex(x => x === parentTab),
    editorValue: '',
    isValidCharacterLength: true,
    isValidTagsLength: true,
    tags: [userSpecialty],
    tagIds: [userSpecialty.filter_id],
    isTagsMaxed: false,
    images: [],
    imageUrls: [],
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'CHANGE_SELECTED_LIST':
      return {
        ...state,
        selectedTabIndex: action.payload,
        tags: [],
        tagIds: [],
      };
    case 'EDITOR_CHANGE':
      return {
        ...state,
        editorValue: action.payload,
        isValidCharacterLength: true,
      };
    case 'TOGGLE_VALID_TAGS':
      return {
        ...state,
        isValidTagsLength: action.payload,
      };
    case 'TOGGLE_MAX_TAGS':
      return {
        ...state,
        isTagsMaxed: action.payload,
      };
    case 'ADD_TAG': {
      const tag = action.payload;
      const newTags = [...state.tags, tag];
      const newTagIds = [...state.tagIds, tag.filter_id.toString()];
      return {
        ...state,
        tags: newTags,
        tagIds: newTagIds,
        maxTags: false,
      };
    }
    case 'DELETE_TAG': {
      const index = action.payload;
      const newTags = state.tags.filter((x, i) => i !== index);
      return {
        ...state,
        tags: newTags,
        tagIds: state.tagIds.filter((x, i) => i !== index),
        maxTags: newTags.length > 9,
      };
    }
    case 'ACCEPT_IMAGE': {
      const { images, imageUrls } = action.payload;
      return {
        ...state,
        images,
        imageUrls,
      };
    }
    case 'REMOVE_IMAGE': {
      const { img, index } = action.payload;
      return {
        ...state,
        images: state.images.filter((x, i) => i !== index),
        imageUrls: state.imageUrls.filter(x => x !== img),
      };
    }
    case 'POST_LESS_CHARS':
      return {
        ...state,
        isValidCharacterLength: false,
      };
    default:
      return state;
  }
}

const StartDiscussionWebStarted = ({ profile }) => {
  const { filters: allFilters } = useSelector(store => store.discussionReducer);
  const dispatch = useDispatch();
  const [state, redDispatch] = useReducer(
    reducer,
    getInitialState(allFilters, profile)
  );
  const {
    selectedTabIndex,
    isValidCharacterLength,
    isValidTagsLength,
    tags,
    tagIds,
    isTagsMaxed,
    editorValue,
    images,
    imageUrls,
  } = state;
  const parentTab = tabLists[selectedTabIndex];

  const dropdownFilters = tabLists.map((x, index) => ({
    value: index,
    label: x,
    is_selected: x === parentTab,
  }));

  function handleDropdownSelect(event) {
    Mixpanel.track('NewsFeedScreenPost', {
      action: 'alternative_tags',
      alternate_tag_name: event.label,
    });
    const selectedIndex = tabLists.findIndex(x => x === event.label);
    redDispatch({
      type: 'CHANGE_SELECTED_LIST',
      payload: selectedIndex,
    });
  }

  function onEditorChange(event) {
    redDispatch({
      type: 'EDITOR_CHANGE',
      payload: getText(event.target),
    });
  }

  function handleTagsChange() {
    redDispatch({
      type: 'TOGGLE_VALID_TAGS',
      payload: true,
    });
  }

  function handleTagAddition(tag) {
    if (tags.length > 9) {
      redDispatch({
        type: 'TOGGLE_MAX_TAGS',
        payload: true,
      });
    }
    if (tags.findIndex(x => x.filter_id === tag.filter_id) === -1) {
      redDispatch({
        type: 'ADD_TAG',
        payload: tag,
      });
    }
  }

  function handleTagDeletion(index) {
    redDispatch({
      type: 'DELETE_TAG',
      payload: index,
    });
  }

  function handleImageAddition(img) {
    const newImages = [];
    const newImageURLs = [];
    const imgTarget = img.target;

    for (let i = 0; i < imgTarget.files.length; i++) {
      const file = imgTarget.files[i];
      newImages.push(file);
      const reader = new FileReader();
      // eslint-disable-next-line func-names
      // eslint-disable-next-line space-before-function-paren
      reader.onloadend = event => {
        newImageURLs.push(event.currentTarget.result);
        redDispatch({
          type: 'ACCEPT_IMAGE',
          payload: {
            images: newImages,
            imageUrls: newImageURLs,
          },
        });
      };
      reader.readAsDataURL(file);
    }
    // Chrome bug!! reset the input to null
    imgTarget.value = null;
    Mixpanel.track('NewsFeedScreenPost', {
      action: 'image_attached',
      image_count: newImages.length,
    });
  }

  function handleImageRemoval(img, index) {
    redDispatch({
      type: 'REMOVE_IMAGE',
      payload: {
        img,
        index,
      },
    });
  }

  function postDiscussion() {
    if (editorValue.trim().length === 0) {
      redDispatch({
        type: 'POST_LESS_CHARS',
      });
      return;
    }
    if (tags.length === 0) {
      redDispatch({
        type: 'TOGGLE_VALID_TAGS',
        payload: false,
      });
      return;
    }
    if (tags.length > 10) {
      redDispatch({
        type: 'TOGGLE_MAX_TAGS',
        payload: true,
      });
      return;
    }
    dispatch(
      postWholeDiscussion({
        description: editorValue,
        no_images: images.length,
        tag_ids: JSON.stringify(tagIds),
        images,
        img_src: imageUrls,
        tag_array: tags,
      })
    );
    dispatch(toggleStartDiscussion(false));
  }

  return (
    <div className="post-case-div-web">
      <div className="post-case-header_v2">
        <div
          className="nopadding"
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <div>
            <p className="post-case-text">
              <PenIcon />
              Start a case discussion in -
            </p>
          </div>
        </div>
        <div className="nopadding">
          <div style={{ float: 'left' }}>
            <Dropdown
              options={dropdownFilters}
              onChange={handleDropdownSelect}
              value={parentTab}
              placeholder={parentTab}
              style={{ float: 'right' }}
            />
          </div>
        </div>
      </div>
      <div
        className="user-case-post"
        style={{ padding: '20px', paddingBottom: '55px' }}
      >
        <div
          className={
            isValidCharacterLength
              ? 'content_editor_v2'
              : 'content_editor_red_v2'
          }
        >
          <Editor
            onInput={onEditorChange}
            onKeyUp={onEditorChange}
            className={`start-discussion-desktop${
              editorValue.length === 0 ? ' has-placeholder' : ''
            }`}
            onPaste={onPaste}
            placeholder="Do provide relevant case history, patient profile, and your findings to help the Doctors provide an informed opinion."
          />
        </div>
        {!isValidCharacterLength && (
          <p style={{ color: 'red', marginTop: '10px' }}>
            Please Add Description
          </p>
        )}

        <div
          className={
            isValidTagsLength ? 'post_case_border' : 'post_case_border_red'
          }
        >
          <span className="tag_your_case">
            &nbsp; <i className="fa fa-search search_icon" />
          </span>
          <TagInput
            tags={tags}
            suggestions={getSuggestionsAsPerFilter(allFilters, parentTab)}
            handleDelete={handleTagDeletion}
            handleAddition={handleTagAddition}
            handleInputChange={handleTagsChange}
            placeholder="Add specialty tags E.g. Cardiology"
          />
        </div>
        {!isValidTagsLength && (
          <p style={{ color: 'red', marginTop: '10px' }}> Please Add Tags</p>
        )}
        {isTagsMaxed && (
          <p style={{ color: 'red', marginTop: '10px' }}>
            You can select upto 10 tags in one case
          </p>
        )}

        <div>
          {Array.from(imageUrls).map((image, i) => (
            <div style={{ display: 'inline-block' }} key={image}>
              <div style={{ position: 'relative' }}>
                <img
                  src={image}
                  className="post_images_v2"
                  alt="User attached media while posting discussion on Curofy"
                />
                <i
                  className="fa fa-times cross_image"
                  onClick={() => handleImageRemoval(image, i)}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="display_inline">
          <label className="fileContainer">
            <img
              src="https://media.curofy.com/4c715f7a87fe120b472a57e1ea78353c.jpg"
              className="image_icon_post"
              alt="Post media while starting discussions on Curofy"
            />
            <span className="image-text">IMAGE</span>
            <form>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageAddition}
              />
            </form>
          </label>
          <div className="float_right" style={{ marginTop: '10px' }}>
            {images.length <= 10 ? (
              <a className="next_button" onClick={postDiscussion}>
                POST
              </a>
            ) : (
              <div className="next_button">
                POST
                <div className="error_images">
                  You can select upto 10 images in one case
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartDiscussionWebStarted;
