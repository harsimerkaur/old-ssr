import React, { Fragment, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { parseQueryParameter, isInViewport } from '../helpers/helperFunctions';
import {
  COLLEGE_STATE,
  getCollegeFriend,
  followUserExtrasList,
  unfollowUserExtrasList,
} from '../actions/extras';
import { Mixpanel } from '../mixpanel';
import '../componentcss/searchcollegefriend.css';
import '../componentcss/collegefriendfound.css';

function getInstituteFromSearch(searchString = '') {
  const searchParams = parseQueryParameter(searchString);
  return Object.prototype.hasOwnProperty.call(searchParams, 'institute_id')
    ? searchParams.institute_id
    : '';
}

function useScrollFetch(getUsers, canFetch) {
  function handleFetch() {
    const allUsersDisplayed = document.getElementsByClassName('tag-container');
    if (allUsersDisplayed.length > 0) {
      const lastUserDisplayed = allUsersDisplayed[allUsersDisplayed.length - 2];
      if (isInViewport(lastUserDisplayed)) {
        getUsers(false);
      }
    }
  }
  useEffect(() => {
    window.addEventListener('scroll', handleFetch);
    return () => {
      window.removeEventListener('scroll', handleFetch);
    };
  }, [canFetch]);
}

const CollegeFriendFound = () => {
  const { OtpVerified, profile } = useSelector(
    store => store.authenticationReducer
  );
  const { collegeFriends } = useSelector(store => store.extrasReducer);
  const { location } = useSelector(store => store.router);
  const instituteId = getInstituteFromSearch(location.search);
  const dispatch = useDispatch();

  const friendsList =
    instituteId in collegeFriends ? collegeFriends[instituteId] : COLLEGE_STATE;

  const { isLoading: showLoader, hasNoData, users = [], page } = friendsList;

  const [canFetch, setCanFetch] = useState(true);

  function fetchData(isInitial) {
    if (canFetch) {
      setCanFetch(false);
      dispatch(getCollegeFriend(instituteId, isInitial));
    }
  }

  useScrollFetch(fetchData, canFetch);

  useEffect(() => {
    fetchData(true);
    Mixpanel.track('WebCollegeFriendSearch', {
      page: 'friend_list',
      action: 'shown',
    });
  }, []);

  useEffect(() => {
    // data not present
    if (hasNoData && showLoader === false) {
      setCanFetch(false);
    }
    // data present
    if (hasNoData === false && showLoader === false) {
      setCanFetch(true);
    }
  }, [hasNoData, showLoader]);

  function addAll() {
    users.forEach(tag => {
      Mixpanel.track('WebCollegeFriendSearch', {
        action: 'click',
        button_click: 'follow',
      });
      dispatch(
        followUserExtrasList({ uname: tag.username }, 'collegefriends', {
          instituteId,
        })
      );
    });
    Mixpanel.track('WebCollegeFriendSearch', {
      action: 'click',
      button_click: 'add_all',
    });
  }

  function followButtonClick(e, uname) {
    if (e.target.classList[0] === 'friend-follow-button') {
      dispatch(
        followUserExtrasList({ uname }, 'collegefriends', { instituteId })
      );
      Mixpanel.track('WebCollegeFriendSearch', {
        action: 'click',
        button_click: 'follow',
      });
    } else {
      dispatch(
        unfollowUserExtrasList(
          {
            username1: profile.user.username,
            username2: uname,
          },
          'collegefriends',
          { instituteId }
        )
      );
      Mixpanel.track('WebCollegeFriendSearch', {
        action: 'click',
        button_click: 'unfollow',
      });
    }
  }

  function checkFriendImage(name, thumbnail) {
    if (thumbnail !== 'no image') {
      return (
        <div className="friend-image">
          <img src={thumbnail} alt={`${name} has a profile on Curofy`} />
        </div>
      );
    }
    let firstLetter = name.split('Dr. ');
    if (firstLetter.length > 1) {
      firstLetter = firstLetter[1][0];
    } else {
      firstLetter = firstLetter[0][0];
    }
    let temp = '#6507B7';
    if (
      firstLetter === 'A' ||
      firstLetter === 'B' ||
      firstLetter === 'C' ||
      firstLetter === 'D' ||
      firstLetter === 'E'
    ) {
      temp = '#E4040B';
    } else if (
      firstLetter === 'G' ||
      firstLetter === 'H' ||
      firstLetter === 'I' ||
      firstLetter === 'J' ||
      firstLetter === 'K'
    ) {
      temp = '#11C10A';
    } else if (
      firstLetter === 'M' ||
      firstLetter === 'N' ||
      firstLetter === 'O' ||
      firstLetter === 'P' ||
      firstLetter === 'Q'
    ) {
      temp = '#5DDB83';
    } else if (
      firstLetter === 'S' ||
      firstLetter === 'T' ||
      firstLetter === 'U' ||
      firstLetter === 'V' ||
      firstLetter === 'W'
    ) {
      temp = '#1A23E0';
    }
    const style = {
      backgroundColor: temp,
    };
    return (
      <div className="friend-image" style={style}>
        <p className="friend-image-text">{firstLetter}</p>
      </div>
    );
  }

  function doneClickRoute() {
    Mixpanel.track('WebCollegeFriendSearch', {
      action: 'click',
      button_click: 'follow',
    });
  }

  function renderCollegeList() {
    return users.map(tag => (
      <div className="tag-container" key={tag.username}>
        <div className="college-found-container">
          {checkFriendImage(tag.display_name, tag.thumbnail)}
          <div className="college-found-tag-name">
            <p>{tag.display_name}</p>
            <br />
            <p className="friend-specialty">{tag.specialty}</p>
            <br />
          </div>
          <div className="friend-follow-button-box">
            {tag.is_following ? (
              <div
                className="friend-following-button"
                onClick={e => followButtonClick(e, tag.username)}
                role="button"
              >
                Following
              </div>
            ) : (
              <div
                className="friend-follow-button"
                onClick={e => followButtonClick(e, tag.username)}
                role="button"
              >
                Follow
              </div>
            )}
          </div>
        </div>
      </div>
    ));
  }

  if (users.length === 0) {
    return (
      <Fragment>
        {OtpVerified && (
          <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
            <div className="we-found-friend">
              <p>
                {users.length === 0 &&
                  hasNoData === false &&
                  `We are trying to find recommendations for you`}
                {hasNoData === true &&
                  page === 0 &&
                  `We found 0 recommendations for you`}
              </p>
            </div>
            {showLoader && (
              <div key={0} style={{ textAlign: 'center' }}>
                <div className="lds-ring">
                  <div />
                  <div />
                  <div />
                  <div />
                </div>
              </div>
            )}
          </div>
        )}
      </Fragment>
    );
  }

  return (
    <Fragment>
      <Helmet>
        <meta charSet="utf-8" />
        <title>See who from your college on Curofy</title>
        <meta
          name="description"
          content="Connect with them and discuss cases together"
        />
        <meta
          property="og:title"
          content="See who from your college on Curofy"
        />
        <meta
          property="og:description"
          content="Connect with them and discuss cases together"
        />
      </Helmet>
      <div
        className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding"
        style={{
          backgroundColor: '#fff',
          marginBottom: '27px',
          minHeight: '100%',
        }}
      >
        <div className="we-found-friend">
          <p>We found {users.length} recommendations for you</p>
        </div>
        <div className="add-all-friend">
          <p>Add All to Network</p>
          <button type="button" className="add-all-button" onClick={addAll}>
            ADD ALL
          </button>
        </div>
        <div className="college-friend-list">
          {renderCollegeList()}
          {showLoader && (
            <div key={0} style={{ textAlign: 'center' }}>
              <div className="lds-ring">
                <div />
                <div />
                <div />
                <div />
              </div>
            </div>
          )}
        </div>
        <Link
          to="/college-friends"
          className="search-done-button"
          onClick={doneClickRoute}
        >
          DONE
        </Link>
      </div>
    </Fragment>
  );
};

export default CollegeFriendFound;
