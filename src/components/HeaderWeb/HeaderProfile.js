import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../../actions/authentication';
import '../../stylesheets/headerprofile.scss';

function useShowProfileDropdown(initialProfile = false) {
  const [isShown, setShown] = useState(initialProfile);

  function toggleProfile() {
    setShown(!isShown);
  }

  function hideProfile() {
    if (isShown) {
      setShown(false);
    }
  }

  useEffect(() => {
    document.addEventListener('click', hideProfile);
    return () => {
      document.removeEventListener('click', hideProfile);
    };
  });

  return [isShown, toggleProfile];
}

const HeaderProfile = () => {
  const [isShown, toggleProfile] = useShowProfileDropdown();
  const { profile = {} } = useSelector(store => store.authenticationReducer);
  const dispatch = useDispatch();

  function logout(e) {
    e.stopPropagation();
    dispatch(logoutUser());
  }

  if (Object.keys(profile).length === 0) {
    return null;
  }

  const {
    profile_pic: profilePic,
    alternate_username: alternateUsername,
    user_web_full_url: userWebFullUrl,
  } = profile.user;
  return (
    <div className="header-profile-wrapper">
      <div role="button" className="header-profile-img" onClick={toggleProfile}>
        <img
          src={
            profilePic !== 'no image'
              ? profilePic
              : 'https://static.curofy.com/web/images/profile.jpg'
          }
          alt="Profile"
        />
      </div>
      <div
        className={`header-profile-dropdown ${
          isShown ? 'header-profile-dropdown-show' : ''
        }`}
      >
        <div className="header-profile-dropdown-list" onClick={toggleProfile}>
          <Link
            to={`/doctor/${userWebFullUrl}`}
            className="header-profile-item"
          >
            View My Profile
          </Link>
          <Link
            to={{
              pathname: '/profileviews',
              state: {
                source: 'header-profile',
              },
            }}
            className="header-profile-item"
          >
            My Profile Views
          </Link>
          <Link to="/bookmarks/cases" className="header-profile-item">
            Saved Cases
          </Link>
          <Link to="/bookmarks/news" className="header-profile-item">
            Saved News
          </Link>
          <div role="button" className="header-profile-item" onClick={logout}>
            Logout
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderProfile;
