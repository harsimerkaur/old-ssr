import React, { Fragment, useState } from 'react';
import { useSelector } from 'react-redux';
import Breadcrumbs from '../basics/Breadcrumbs';
import UserAccomplishment from './UserAccomplishment';
import UserBasicDetails from './UserBasicDetails';
import UserDiseases from './UserDiseases';
import UserCmes from './UserCmes';
import UserEducation from './UserEducation';
import UserExperience from './UserExperience';
import UserLanguages from './UserLanguages';
import UserMemberships from './UserMemberships';
import UserRecommendation from './UserRecommendation';
import UserSubSpecialty from './UserSubSpecialty';
import UserVolunteer from './UserVolunteer';
import ClinicListing from './ClinicListing';
import DoctorCarousel from '../DoctorsCarousel';
import { formLinkFromSpecialtyCity } from '../CitySpecialty/helpers';
import EConsultBanner from '../EConsultBanner';
import '../../componentcss/userprofilefull.css';
import OneTapSignIn from './one-tap-sign-in';
import { useIsMobile } from '../../actions/VerifyMobileAction';

const UserProfileFull = ({ profile = {} }) => {
  const [shouldShowProfile, setShouldShowProfile] = useState(true);
  const { profile: loggedInUserProfile } = useSelector(
    store => store.authenticationReducer
  );
  const isMobileViewport = useIsMobile();
  function showFullProfile() {
    setShouldShowProfile(true);
  }
  if (Object.keys(profile).length === 0) {
    return null;
  }
  const {
    specialty_city_link: specialtyCityLink,
    user,
    user_disease_expertise: userDiseases = null,
    user_web_full_url: userWebFullUrl,
  } = profile;
  const navigationLinks = [
    {
      name: specialtyCityLink.title,
      route: specialtyCityLink.route,
      getPath: formLinkFromSpecialtyCity,
    },
    {
      name: user.display_name,
      route: `/doctor/${userWebFullUrl}`,
    },
  ];

  return (
    <Fragment>
      {/* TODO: Hidden for a few days. */}
      {/* <EConsultBanner /> */}
      {profile.user_on_location.length > 0 && (
        <DoctorCarousel docDetails={profile.user_on_location} />
      )}
      <div className="user-profile-container">
        <Breadcrumbs
          navigationLinks={navigationLinks}
          source="profile-breadcrumbs"
        />
        <div className="user-profile-details-container">
          <UserBasicDetails details={profile} />
        </div>
        <div>
          {shouldShowProfile === false && (
            <div className="view-profile-container">
              <div className="full-profile-text-container clearfix">
                <button
                  type="button"
                  onClick={showFullProfile}
                  className="view-profile-btn"
                >
                  View Full Profile
                </button>
              </div>
            </div>
          )}
          {userDiseases && <UserDiseases userDiseases={userDiseases} />}
          <div
            className={
              shouldShowProfile
                ? 'full-profile-container-box'
                : 'full-profile-container-box-no-display'
            }
          >
            {profile.cross_profile &&
              Object.keys(profile.cross_profile).length > 0 &&
              Object.prototype.hasOwnProperty.call(
                profile.cross_profile,
                'practice_locations'
              ) && (
                <Fragment>
                  {profile.cross_profile.practice_locations.length > 0 && (
                    <div className="experience-container clearfix">
                      <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding">
                        <div className="summaryDetailsRecommend">
                          <div className="middle_logoDiv">
                            <img
                              className="middle_logo_v2"
                              src="https://media.curofy.com/f149be3199beb2ab5d6fa6191f9573b1.jpg"
                              alt={`${profile.user.display_name}'s Recommendations in Curofy`}
                            />
                          </div>
                          <div className="middle_titleDiv">
                            <h2 className="middle_title_v2">Clinics</h2>
                          </div>
                        </div>
                        <ClinicListing {...profile.cross_profile} />
                      </div>
                    </div>
                  )}
                </Fragment>
              )}
            {profile.recommendations_count > 0 && (
              <div className="experience-container clearfix">
                <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding">
                  <div className="divider1Div">
                    <div className="divider1_v2" />
                  </div>
                  <div className="summaryDetailsRecommend">
                    <div className="middle_logoDiv">
                      <img
                        className="middle_logo_v2"
                        src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-recommendation@3x.png?v6.0.9"
                        alt={`${profile.user.display_name}'s Recommendations in Curofy`}
                      />
                    </div>
                    <div className="middle_titleDiv">
                      <h2 className="middle_title_v2">Recommendations</h2>
                    </div>
                  </div>
                </div>
                <UserRecommendation
                  recommendations={profile.recommendations_expanded}
                />
              </div>
            )}

            {profile.sub_specialities.length > 0 && (
              <div className="experience-container clearfix clearfix">
                <div
                  className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding"
                  id="subSpecialitySection"
                >
                  <div className="summaryDetailsDiv_v2">
                    <div className="summaryDetails">
                      <div className="middle_logoDiv">
                        <img
                          className="middle_logo_v2"
                          src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-sub-specialty@3x.png?v6.0.9"
                          alt={`Sub specialties of ${profile.user.display_name}`}
                        />
                      </div>
                      <div className="middle_titleDiv">
                        <h2 className="middle_title_v2">Sub Speciality </h2>
                      </div>
                    </div>
                    <div className="summary_textDiv2">
                      <UserSubSpecialty
                        specialities={profile.sub_specialities}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {profile.experience.length > 0 && (
              <div className="experience-container clearfix clearfix">
                <div
                  className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding"
                  id="experienceSection"
                >
                  <div className="summaryDetailsDiv_v2">
                    <div className="summaryDetails">
                      <div className="middle_logoDiv">
                        <img
                          className="middle_logo_v2"
                          src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-experience@3x.png?v6.0.9"
                          alt={`Experiences of ${profile.user.display_name}`}
                        />
                      </div>
                      <div className="middle_titleDiv">
                        <h2 className="middle_title_v2">Experience</h2>
                      </div>
                    </div>
                    <UserExperience experiences={profile.experience} />
                  </div>
                </div>
              </div>
            )}

            {profile.education.length > 0 && (
              <div className="experience-container clearfix">
                <div
                  className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding"
                  id="educationSection"
                >
                  <div className="summaryDetailsDiv_v2">
                    <div className="summaryDetails">
                      <div className="middle_logoDiv">
                        <img
                          className="middle_logo_v2"
                          src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-education@3x.png?v6.0.9"
                          alt={`Education experience of ${profile.user.display_name}`}
                        />
                      </div>
                      <div className="middle_titleDiv">
                        <h2 className="middle_title_v2">Education</h2>
                      </div>
                    </div>
                    <UserEducation educations={profile.education} />
                  </div>
                </div>
              </div>
            )}

            {profile.accomplishments.length > 0 && (
              <div className="experience-container clearfix">
                <div
                  className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding"
                  id="educationSection"
                >
                  <div className="summaryDetailsDiv_v2">
                    <div className="summaryDetails">
                      <div className="middle_logoDiv">
                        <img
                          className="middle_logo_v2"
                          src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-awards@3x.png?v6.0.9"
                          alt={`Accomplishments of ${profile.user.display_name}`}
                        />
                      </div>
                      <div className="middle_titleDiv">
                        <h2 className="middle_title_v2">Awards & Honors</h2>
                      </div>
                    </div>
                    <UserAccomplishment
                      accomplishments={profile.accomplishments}
                    />
                  </div>
                </div>
              </div>
            )}

            {profile.memberships.length > 0 && (
              <div className="experience-container clearfix">
                <div
                  className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding"
                  id="educationSection"
                >
                  <div className="summaryDetailsDiv_v2">
                    <div className="summaryDetails">
                      <div className="middle_logoDiv">
                        <img
                          className="middle_logo_v2"
                          src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-memberships@3x.png?v6.0.9"
                          alt={`Memberships of ${profile.user.display_name}`}
                        />
                      </div>
                      <div className="middle_titleDiv">
                        <h2 className="middle_title_v2">Memberships</h2>
                      </div>
                    </div>

                    <UserMemberships memberships={profile.memberships} />
                  </div>
                </div>
              </div>
            )}

            {profile.cmes.length > 0 && (
              <div className="experience-container clearfix">
                <div
                  className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding"
                  id="educationSection"
                >
                  <div className="summaryDetailsDiv_v2">
                    <div className="summaryDetails">
                      <div className="middle_logoDiv">
                        <img
                          className="middle_logo_v2"
                          src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-cme@3x.png?v6.0.9"
                          alt={`CMEs attended by ${profile.user.display_name}`}
                        />
                      </div>
                      <div className="middle_titleDiv">
                        <h2 className="middle_title_v2">CMEs Attended</h2>
                      </div>
                    </div>
                    <UserCmes cmes={profile.cmes} />
                  </div>
                </div>
              </div>
            )}

            {profile.volunteer_experience.length > 0 && (
              <div className="experience-container clearfix">
                <div
                  className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding"
                  id="educationSection"
                >
                  <div className="summaryDetailsDiv_v2">
                    <div className="summaryDetails">
                      <div className="middle_logoDiv">
                        <img
                          className="middle_logo_v2"
                          src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-volenteer@3x.png?v6.0.9"
                          alt={`Volunteer Experiences of ${profile.user.display_name}`}
                        />
                      </div>
                      <div className="middle_titleDiv">
                        <h2 className="middle_title_v2">
                          Volunteer Experience
                        </h2>
                      </div>
                    </div>
                    <UserVolunteer volunteer={profile.volunteer_experience} />
                  </div>
                </div>
              </div>
            )}

            {profile.languages.length > 0 && (
              <div className="experience-container clearfix">
                <div
                  className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding"
                  id="educationSection"
                >
                  <div className="summaryDetailsDiv_v2">
                    <div className="summaryDetails">
                      <div className="middle_logoDiv">
                        <img
                          className="middle_logo_v2"
                          src="https://static.curofy.com/v6.0.9/webprofiles/images/profile-languages@3x.png?v6.0.9"
                          alt={`Languages known by ${profile.user.display_name}`}
                        />
                      </div>
                      <div className="middle_titleDiv">
                        <h2 className="middle_title_v2">Languages</h2>
                      </div>
                    </div>
                    <UserLanguages languages={profile.languages} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {!Object.keys(loggedInUserProfile).length && isMobileViewport ? (
        <OneTapSignIn className="one-tap-signin" />
      ) : null}
    </Fragment>
  );
};

export default UserProfileFull;
