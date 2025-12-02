import React from 'react';
import ProfilePic from '../ProfilePic';
import { useConnectionsSeeAll } from './helpers';
import '../../componentcss/userrecommendations.css';

const MIN_TO_SHOW = 2;

const UserRecommendation = ({ recommendations }) => {
  const [isSeeAll, onClick] = useConnectionsSeeAll(recommendations);
  const howMuchToShow = isSeeAll
    ? recommendations.slice(0, MIN_TO_SHOW)
    : recommendations;
  return (
    <div
      className="col-lg-12 col-md-12 col-sm-12 col-xs-12 nopadding"
      id="recommendationID"
    >
      <div className="summaryDetailsDiv_v2">
        <div className="summary_textDiv1 clearfix">
          {howMuchToShow.map(recommend => (
            <div
              className="recommendation1 clearfix"
              key={recommend.user.web_url}
            >
              <div className="recommendDoctor_imageDiv clearfix">
                <div className="dr-bio clearfix">
                  <div className="col-xs-2 col-sm-3 col-md-1 col-lg-1 nopadding">
                    <div className="dr-img-recomend">
                      <ProfilePic
                        name={recommend.user.name}
                        url={recommend.user.image}
                        alternateUsername={recommend.user.alternate_username}
                        userWebFullUrl={recommend.user.user_web_full_url}
                        propsForImageContainer={{
                          className: 'user-info-pic',
                        }}
                        propsForImage={{
                          className: 'web-dr-img',
                          alt: 'User Recommendations avatar',
                        }}
                        propsForNameContainer={{
                          className: 'user-info-pic-name',
                          style: { marginTop: '12px', paddingLeft: '10px' },
                        }}
                        propsForName={{
                          className: 'profile-pic-option-name',
                        }}
                      />
                    </div>
                  </div>
                  <div className="col-xs-10 col-sm-9 col-md-9 col-lg-9 nopadding">
                    <div className="dr-description-block">
                      <div className="dr-details">
                        <p className="recommend-dr-name">
                          <a
                            className="recommend-dr-name"
                            href={recommend.user.web_url}
                          >
                            {recommend.user.name}
                          </a>
                        </p>
                        <p className="dr-details-text">
                          {recommend.user.specialty}
                        </p>
                      </div>
                      {recommend.recommended_text && (
                        <div className="summary_text">
                          <div className="recommendDoctor_textDiv1">
                            <p className="recommendDoctor_text_v2">
                              <span className="Invertedcomma">&#8220;</span>
                              {recommend.recommended_text}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {isSeeAll && (
            <div
              role="button"
              className="user-profile-show-more"
              onClick={onClick}
            >
              Show More
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserRecommendation;
