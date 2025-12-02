import React from 'react';
import { Helmet } from 'react-helmet';
import DiscussionUserInfo from '../DiscussionUserInfo';
import '../../componentcss/userprofilesuggestedusers.css';

const UserProfileSuggestedUsers = ({ data, view_title: viewTitle }) => {
  const JSONLD = () => {
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Suggested Doctors',
      description: 'A list of suggested doctors for reference.',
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
    <div className="user-profile-suggested-users">
      <Helmet>
        <script className="structured-data-list" type="application/ld+json">
          {JSON.stringify(JSONLD())}
        </script>
      </Helmet>

      <p className="suggested-users-people-also-viewed">{viewTitle}</p>
      {data.map(user => (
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
    </div>
  );
};

export default UserProfileSuggestedUsers;
