import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import DiscussionUserInfo from '../DiscussionUserInfo';
import '../../componentcss/userfollowersdetails.css';

const MIN_TO_SHOW = 2;

function useConnectionsSeeAll(connectionsList) {
  const hasExceedingConnections = connectionsList.length > MIN_TO_SHOW;
  const [isSeeAll, setIsSeeAll] = useState(hasExceedingConnections);
  function handleClick() {
    setIsSeeAll(false);
  }
  return [isSeeAll, handleClick];
}

const UserFollowersDetails = ({ view_title: viewTitle, data }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(data);
  const howMuchToShow = isSeeAll ? data.slice(0, MIN_TO_SHOW) : data;

  const JSONLD = () => {
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'connected doctors',
      description: 'A list of connected doctors.',
      itemListElement: data.map((doctor, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Person',
          name: doctor.displayName,
          alternateName: doctor.alternateUsername,
          identifier: doctor.username,
          image:
            doctor.profilePicWeb === 'no image'
              ? 'https://media.curofy.com/f7ee8278f3be05de3728cc9d8e2e02df_1.jpg'
              : doctor.profilePicWeb,
          speciality: doctor.speciality,
        },
      })),
    };
  };

  return (
    <div className="user-profile-followers-details">
      <Helmet>
        <script className="structured-data-list" type="application/ld+json">
          {JSON.stringify(JSONLD())}
        </script>
      </Helmet>
      <div className="follower-details-connection-wrapper">
        <p className="follower-details-recent-connections">{viewTitle}</p>
        {howMuchToShow.map(user => (
          <DiscussionUserInfo
            key={user.username}
            profilePic={user.image}
            displayName={user.name}
            userTagLine={user.specialty}
            username={user.username}
            alternateUsername={user.alternate_username}
            userWebFullUrl={user.user_web_full_url}
            leaderboardLevel={user.leaderboard_level}
            showDeleteDiscussion={false}
            showFollowUnfollowButton={false}
            fullname={user.fullname}
            hasBottomBorder={false}
            dataNoindex
          />
        ))}
        {isSeeAll && (
          <div className="follower-details-more-connections">
            + {data.length - howMuchToShow.length} More
          </div>
        )}
      </div>
      {isSeeAll && (
        <div
          role="button"
          className="follower-detail-see-all"
          onClick={onClick}
        >
          See All
        </div>
      )}
    </div>
  );
};

export default UserFollowersDetails;
