import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import BookAppointment from '../BookAppointment';
import ClampLines from '../../helpers/ClampLines';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import ProfilePic from '../ProfilePic';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../componentcss/doctorCarousel.css';

const DoctorCarousel = ({ docDetails }) => {
  const isMobileViewport = useIsMobile();
  const slidesToShow = isMobileViewport ? 2 : 3;

  const slidesValue =
    docDetails.length < slidesToShow ? docDetails.length : slidesToShow;
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: slidesValue,
    slidesToScroll: slidesValue,
  };

  return (
    <Fragment>
      <div className="doctor-carousel">
        <Slider {...settings}>
          {docDetails.map(obj => (
            <div key={obj.username} className="doctor-card">
              <div>
                <ProfilePic
                  name={obj.name}
                  url={obj.image}
                  propsForImageContainer={{
                    className: 'user-profile-pic-div',
                  }}
                  propsForImage={{
                    className: 'carousel-image',
                    alt: 'User Side Profile',
                  }}
                  propsForNameContainer={{
                    className: 'user-profile-pic-div-name',
                    style: { textAlign: 'center' },
                  }}
                  propsForName={{
                    className: 'carousel-image-name',
                  }}
                  alternateUsername={obj.alternate_username}
                  userWebFullUrl={obj.user_web_full_url}
                  asLink
                />
              </div>
              <div className="carsouel-details">
                <Link className="recommend-dr-name" to={obj.alternate_username}>
                  <ClampLines id={obj.username} text={obj.name} lines={2} />
                </Link>
                <div className="dr-details-text">{obj.specialty}</div>
              </div>
              <div>
                <BookAppointment
                  doctorsName={obj.name}
                  doctorsUsername={obj.username}
                  hasAccess
                  showDesktop
                  source="carousel"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </Fragment>
  );
};

export default DoctorCarousel;
