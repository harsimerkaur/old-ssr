import React from 'react';
import styled from 'styled-components';
import Slider from 'react-slick';
import { useIsMobile } from '../../actions/VerifyMobileAction';
import { HOME_PAGE_PEOPLE_DATA } from '../../constants/CompanyData';
import { getColor, mediaSizes } from '../../styled/variables';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Wrapper = styled.div`
  padding: 70px;
  margin-top: 40px;
  .slick-slide {
    padding: 12px;
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    padding: 40px;
    margin-top: 0;
    .slick-slide {
      padding: 0;
    }
  }
`;

const CarouselPerson = styled.div`
  margin: 12px;
  height: 180px;
  border-radius: 10px;
  background-color: rgba(0, 0, 0, 0.4);
  padding: 30px;
  @media only screen and (max-width: ${mediaSizes.extraLarge}) {
    height: auto;
    margin: 250px;
    margin: 10px;
    width: auto;
  }
  @media only screen and (max-width: ${mediaSizes.large}) {
    height: 180px;
  }
  @media only screen and (max-width: ${mediaSizes.medium}) {
    width: 248px;
    object-fit: contain;
    border-radius: 5px;
    padding: 10px;
    margin: auto;
  }
`;

const UserDetails = styled.div`
  display: flex;
`;

const UserImage = styled.img`
  border-radius: 100%;
  height: 48px;
  width: 48px;
  object-fit: contain;
`;

const UserData = styled.div`
  margin-left: 20px;
`;

const UserName = styled.p`
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.6px;
  color: #fefefe;
  margin-bottom: 0;
`;

const UserDesignation = styled.p`
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 0.5px;
  color: ${({ theme }) => getColor(theme).background.paper};
`;

const FeedbackText = styled.p`
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.7px;
  color: #fefefe;
  padding-top: 20px;
`;

const HomePageCarousel = () => {
  const isMobileViewport = useIsMobile();

  const slides = isMobileViewport ? 1 : 2;
  const settings = {
    infinite: true,
    slidesToShow: slides,
    slidesToScroll: slides,
    swipeToSlide: true,
    touchThreshold: 10,
    speed: 500,
  };

  return (
    <Wrapper>
      <Slider {...settings}>
        {HOME_PAGE_PEOPLE_DATA.map(person => (
          <CarouselPerson key={person.userName}>
            <UserDetails>
              <UserImage src={person.userImage} alt={person.userName} />
              <UserData>
                <UserName>{person.userName}</UserName>
                <UserDesignation>{person.designation}</UserDesignation>
              </UserData>
            </UserDetails>
            <FeedbackText>{person.feedback}</FeedbackText>
          </CarouselPerson>
        ))}
      </Slider>
    </Wrapper>
  );
};

export default HomePageCarousel;
