import React, { Fragment, useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import classnames from 'classnames';
import { diseaseTabs } from './DiseaseConstants';
import { isInViewport } from '../../helpers/helperFunctions';
import { getUserDiseasePage } from '../../actions/discussion';
import UserDetailsCard from '../UserDetailsCard';
import NotFoundBanner from '../NotFoundBanner';

const DiseaseDoctorsList = ({
  doctorsList,
  diseaseNameHashId,
  loadDoctors = false, // Flag to check if load more doctors is required.
  backgroundWhite = false,
}) => {
  const [moreLoad, setMoreLoad] = useState(true);
  const [isLoading, setIsLoading] = useState(loadDoctors);
  const { diseaseUsers, actionType, diseasePageUsersLoading } = useSelector(
    store => store.discussionReducer
  );
  const [page, setPage] = useState(1); // initial page is set to 1 as diseasePage users are fetched in parent component.
  const users = [];

  // If doctorsList props exist then don't use diseaseUsers from store.
  // loadDoctors is a flag to enable load more doctors option.
  if (loadDoctors && diseaseUsers) {
    users.push(...diseaseUsers);
  } else if (doctorsList && doctorsList.length) {
    users.push(...doctorsList);
  }
  const dispatch = useDispatch();

  useEffect(() => {
    // To check if window is scrolled to last element of list and
    // set loader true.
    function handleFetch() {
      const allUsersDisplayed = document.querySelectorAll(
        '[class="user-details-card-wrapper"]'
      );
      if (allUsersDisplayed.length > 0 && moreLoad) {
        const lastUser = allUsersDisplayed[allUsersDisplayed.length - 1];
        // Check scroll reach last element and diseaseUsers are more than 10 only then
        // new disease users are to be fetched.
        if (isInViewport(lastUser) && !isLoading && diseaseUsers.length > 10) {
          setIsLoading(true);
        }
      }
    }

    if (loadDoctors) {
      window.addEventListener('scroll', handleFetch);
    }
    return () => {
      window.removeEventListener('scroll', handleFetch);
    };
  });

  function fetchUserDiseasePage() {
    dispatch(
      getUserDiseasePage({
        page,
        type: diseaseTabs.PEOPLE,
        disease_id: diseaseNameHashId,
      })
    );
  }

  useEffect(() => {
    if (isLoading && loadDoctors && diseaseUsers && diseaseUsers.length) {
      fetchUserDiseasePage();
      setPage(page + 1);
    }
  }, [isLoading]);

  useEffect(() => {
    if (actionType === 'DISEASE_USERS_NO_MORE_DATA') {
      setIsLoading(false);
      setMoreLoad(false);
    }
  }, [actionType]);

  useEffect(() => {
    if (!diseasePageUsersLoading) {
      setIsLoading(false);
    }
  }, [diseasePageUsersLoading]);

  function showEmptyState() {
    return !loadDoctors && !diseaseUsers.length;
  }

  return (
    <Fragment>
      {users && users.length ? (
        <div
          className={classnames({
            'doctors-list-container': true,
            'doctors-list-white-bg': backgroundWhite,
          })}
        >
          {users.map(doctor => (
            <UserDetailsCard
              key={doctor.uid}
              profilePic={doctor.image}
              displayName={doctor.user.display_name}
              userTagLine={doctor.user.speciality}
              username={doctor.user.username}
              alternateUsername={doctor.user.alternate_username}
              userWebFullUrl={doctor.user_web_full_url}
              fullname={doctor.user.fullname}
              locality={doctor.user.locality}
              followersCount={doctor.followers_count}
              experience={doctor.experience}
              education={doctor.education}
              recommendation={doctor.recommended_users_count}
              languages={doctor.languages}
              crossTabShown={doctor.cross_tab_shown}
              bookAppointmentSource="direct"
            />
          ))}
        </div>
      ) : (
        showEmptyState() && <NotFoundBanner title="No Doctors Exists." />
      )}
      {isLoading && (
        <div style={{ textAlign: 'center' }}>
          <div className="lds-ring">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
      )}
    </Fragment>
  );
};

export default DiseaseDoctorsList;
