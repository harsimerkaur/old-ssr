import React, { Fragment, useEffect, useReducer } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { go } from 'connected-react-router';
import { Helmet } from 'react-helmet';
import { postWholeDiscussion } from '../actions/discussion';
import { FILTER_TABS } from '../utils/appConstants';
import { Mixpanel } from '../mixpanel';
import '../componentcss/postcasefilter.css';
import '../componentcss/postfilterscreen.css';

function getFilterByName(allFilters, toSelectTag) {
  let userSpecialty = [];
  let parentTab = '';

  allFilters.forEach(filters => {
    const specialtyFilter = filters.tags.filter(
      tag => tag.name === toSelectTag
    );
    // this is the user specialty
    if (specialtyFilter.length > 0) {
      parentTab = filters.list_name;
      userSpecialty = specialtyFilter;
    }
  });
  return {
    userSpecialty,
    parentTab,
  };
}

function getSelectedFilter(allFilters, profile) {
  let userSpecialty = [];
  let parentTab = '';

  allFilters.forEach(filters => {
    const specialtyFilter = filters.tags.filter(tag => tag.is_selected);
    // this is the user specialty
    if (specialtyFilter.length > 0) {
      parentTab = filters.list_name;
      userSpecialty = specialtyFilter;
    }
  });
  if (parentTab === '') {
    return getFilterByName(allFilters, profile.user._specialty.specialty_name);
  }
  return {
    userSpecialty,
    parentTab,
  };
}

function getInitialState(postDiscussionData, allFilters, profile) {
  const { userSpecialty: specialtyArray, parentTab } = getSelectedFilter(
    allFilters,
    profile
  );
  const userSpecialty = specialtyArray[0];
  const childTab = FILTER_TABS.filter(name => name !== parentTab)[0];

  return {
    no_images: postDiscussionData.imageUrls.length,
    description: postDiscussionData.description,
    image_urls: postDiscussionData.imageUrls,
    image_src: postDiscussionData.imgSrc,
    list_nameA: parentTab,
    list_nameB: childTab,
    checkedCount: 0,
    tag_array: [userSpecialty],
    tag_ids: [userSpecialty.filter_id],
    maxTags: false,
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_INITIAL_STATE':
      return action.payload;
    case 'MAX_TAGS':
      return {
        ...state,
        maxTags: true,
      };
    case 'NO_MAX_TAGS':
      return {
        ...state,
        maxTags: false,
      };
    case 'SELECT_TAG':
      return {
        ...state,
        tag_array: [
          ...state.tag_array,
          { filter_id: action.clickedValue, name: action.clickedName },
        ],
        tag_ids: [...state.tag_ids, parseInt(action.clickedValue, 10)],
        checkedCount: state.checkedCount + 1,
      };
    case 'UNSELECT_TAG':
      return {
        ...state,
        tag_array: state.tag_array.splice(
          state.tag_array.findIndex(
            x => x.filter_id === action.unselectedFilter
          ),
          1
        ),
        tag_ids: state.tag_ids.splice(
          state.tag_ids.indexOf(parseInt(action.clickedValue, 10)),
          1
        ),
        checkedCount: state.checkedCount - 1,
      };
    case 'CHANGE_LIST':
      return {
        ...state,
        list_nameA: action.listName,
        list_nameB: state.list_nameA,
        tag_array: [],
        tag_ids: [],
        checkedCount: 0,
        maxTags: false,
      };
    default:
      return state;
  }
}

const PostFilterScreen = ({ history }) => {
  const { filters: allFilters, postDiscussionData } = useSelector(
    store => store.discussionReducer
  );
  const { profile } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  const INITIAL_STATE = getInitialState(
    postDiscussionData,
    allFilters,
    profile
  );

  const [state, redDispatch] = useReducer(reducer, INITIAL_STATE);

  useEffect(() => {
    Mixpanel.track('NewsFeedScreenPost', { action: 'tag_screen_shown' });
  }, []);

  function handleClick(e) {
    const clickedValue = e.target.value;
    const clickedName = e.target.name;

    if (e.target.checked) {
      if (state.tag_array.length < 10) {
        redDispatch({
          type: 'SELECT_TAG',
          clickedValue,
          clickedName,
        });
      } else {
        redDispatch({
          type: 'MAX_TAGS',
        });
      }
    } else {
      redDispatch({
        type: 'UNSELECT_TAG',
        unselectedFilter: e.target.value,
        clickedValue,
      });
    }
  }

  function postDiscussion() {
    if (state.tag_array.length > 0 && state.tag_array.length <= 10) {
      Mixpanel.track('NewsFeedScreenPost', {
        action: 'post_started',
        tag_count: state.tag_array.length,
        image_count: state.no_images,
      });
      dispatch(
        postWholeDiscussion({
          description: state.description,
          no_images: state.no_images,
          tag_ids: JSON.stringify(state.tag_ids),
          images: state.image_urls,
          img_src: state.image_src,
          tag_array: state.tag_array,
        })
      );
      history.push({ pathname: '/' });
      // history.go(-2);
    } else {
      redDispatch({
        type: 'MAX_TAGS',
      });
    }
  }

  function changeList(listName) {
    redDispatch({
      type: 'CHANGE_LIST',
      listName,
    });
    Mixpanel.track('NewsFeedScreenPost', {
      action: 'alternative_tags',
      alternate_tag_name: listName,
    });
  }

  function hideWarning() {
    redDispatch({
      type: 'NO_MAX_TAGS',
    });
  }

  function goBackPostScreen() {
    dispatch(go(-1));
  }

  const options = allFilters.map(option => {
    if (option.list_name === state.list_nameA) {
      return option.tags.map(tags => {
        return (
          <label className="label_class" key={tags.filter_id}>
            {tags.name}
            <input
              onChange={handleClick}
              type="checkbox"
              name={tags.name}
              value={tags.filter_id}
              className="checkbox_filter"
              checked={state.tag_ids.includes(tags.filter_id)}
            />
          </label>
        );
      });
    }
  });

  const selectedTags = state.tag_array.map(option => {
    if (option) {
      return (
        <label className="label_class" key={option.filter_id}>
          {option.name}
          <input
            onChange={handleClick}
            type="checkbox"
            name={option.name}
            value={option.filter_id}
            className="checkbox_filter"
            checked="checked"
          />
        </label>
      );
    }
  });

  return (
    <Fragment>
      <Helmet>
        <meta charSet="UTF-8" />
        <title>Select Specialty | Curofy</title>
        <meta property="og:title" content="Select Specialty | Curofy" />
      </Helmet>
      <div className="row reverse_row case-post-mobile-container">
        <div className="col-xs-12 post_case_div">
          <div
            className="display_flex"
            style={{ justifyContent: 'space-between', padding: '2%' }}
          >
            <div>
              <h6 className="post_a_case">
                <button type="button" onClick={goBackPostScreen}>
                  <img
                    src="https://media.curofy.com/7e3075cc4f962eb5f6841be70d51e2c9.jpg"
                    className="post_back_image"
                    alt="Back button Curofy Post Discussion"
                  />
                  &nbsp; &nbsp;
                </button>
                Tag Your Case
              </h6>
            </div>
            <div className="next_button_2_wrapper">
              <button
                className="next_button_2"
                onClick={postDiscussion}
                type="button"
              >
                POST
              </button>
            </div>
          </div>
        </div>
        <div className="tag_div">
          <div>
            {state.tag_array.length > 0 && (
              <img
                src="https://media.curofy.com/03e0ab84d10d87c499da594462d0c3b2.jpg"
                className="all_tags"
                alt="Selected Specialties Curofy Post Discussion"
              />
            )}{' '}
            {state.tag_array.length > 0 && selectedTags}
          </div>
          {state.maxTags && (
            <div className="success">
              <small>You can select upto 10 tags in one case</small>{' '}
              <button type="button" onClick={hideWarning}>
                OK
              </button>
            </div>
          )}
          <div>
            <img
              src="https://media.curofy.com/04bfe74f0ca53758dd2c923396fe4493.jpg"
              className="all_tags"
              alt="All Specialties Curofy Post Discussion"
            />
            {options}
          </div>
        </div>
        <div className="or_div">
          <img
            src="https://media.curofy.com/b0d7d7d095ac8c898295f3ec9bc2acd8.jpg"
            className="or_seperator"
            alt="OR seperator Curofy Post Discussion"
          />
          <p className="alternate_case">
            Post this case to{' '}
            <button
              type="button"
              className="alternate_case_link"
              onClick={() => changeList(state.list_nameB)}
            >
              {state.list_nameB}
            </button>
          </p>
        </div>
      </div>
    </Fragment>
  );
};

export default PostFilterScreen;
