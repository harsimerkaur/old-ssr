import React, { Fragment } from 'react';
import styled, { css } from 'styled-components';
import ProfilePic from '../ProfilePic';
import FlowerBadge from '../icons/FlowerBadge';
import { getColor, mediaSizes } from '../../styled/variables';

const DoctorCardContainer = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  .top-performer-pic-name-container,
  .top-performer-pic-container {
    margin-right: 12px;
    margin-bottom: 0;
  }
  .top-performer-pic {
    object-fit: cover;
  }
  flex-direction: column;
`;

const ProfilePicAndDetails = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
`;

const DoctorDetails = styled.div`
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
`;

const UserData = styled.div``;

const Name = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin-bottom: 0;
`;

const Specialty = styled.p`
  font-size: 12px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin-bottom: 0;
`;

const LocationAndFollowers = styled.div`
  display: flex;
  flex-direction: column;
  @media only screen and (min-width: ${mediaSizes.extraLarge}) {
    margin-right: 3rem;
  }
`;

const Location = styled.p`
  font-size: 12px;
  color: ${({ theme }) => getColor(theme).text.secondary};
  margin-bottom: 0;
  justify-content: flex-end;
  display: flex;
  text-align: right;
  @media only screen and (max-width: ${mediaSizes.extraLarge}) {
    text-align: left !important;
  }
`;

const Followers = styled.p`
  font-size: 12px;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin-bottom: 0;
  display: flex;
  justify-content: flex-end;
  font-weight: bold;
  text-align: right;
  @media only screen and (max-width: ${mediaSizes.extraLarge}) {
    text-align: left !important;
  }
`;

const Experience = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 0 1rem;
`;

const ExperiencePost = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.primary};
  margin: 0;
`;

const ExperienceHospitalAndCountry = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.secondary};
`;

const DoctorCard = ({ user }) => {
  return (
    <DoctorCardContainer data-role="doctor-card-wrapper">
      <ProfilePicAndDetails>
        <ProfilePic
          name={user.display_name}
          url={user.profile_pic}
          userWebFullUrl={user.user_web_full_url}
          alternateUsername={user.alternate_username}
          propsForImageContainer={{
            className: 'top-performer-pic-container',
          }}
          propsForImage={{
            className: 'top-performer-pic',
            alt: 'Quiz Top Performers',
          }}
          propsForNameContainer={{
            className: 'top-performer-pic-name-container',
          }}
          propsForName={{
            className: 'top-performer-pic-name',
          }}
        />
        <DoctorDetails>
          <UserData>
            <Name>{user.display_name}</Name>
            <Specialty>{user.specialty}</Specialty>
          </UserData>
          <LocationAndFollowers>
            <Location>{user.city}</Location>
            <Followers>{user.no_followers} followers</Followers>
          </LocationAndFollowers>
        </DoctorDetails>
      </ProfilePicAndDetails>
      <Experience>
        <ExperiencePost>
          {user.experience && user.experience[0]
            ? user.experience[0].post
            : null}
          Pediatrics
        </ExperiencePost>
        <ExperienceHospitalAndCountry>
          {user.experience && user.experience[0]
            ? `${user.experience[0].hospital} ${user.experience[0].country}`
            : null}
          hospital India
        </ExperienceHospitalAndCountry>
      </Experience>
    </DoctorCardContainer>
  );
};

export default DoctorCard;
