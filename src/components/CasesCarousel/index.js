import React from 'react';
import HorizontalMulSlider from '../HorizontalMulSlider';
import CarouselItem from '../HorizontalMulSlider/CarouselItem';

const CasesCarousel = ({
  cases,
  headerData,
  startIndex,
  handleDiscussionClick,
  source = 'direct',
}) => (
  <HorizontalMulSlider headerData={headerData} startIndex={startIndex}>
    {cases.map(eachCase => (
      <CarouselItem
        key={eachCase.discussion_id}
        carouselId={eachCase.discussion_id}
        carouselLink={`/discussion/${eachCase.discussion_id}`}
        carouselImages={eachCase.images}
        carouselDescription={eachCase.full_description}
        carouselAuthor={eachCase.user.display_name}
        leftObject={{
          name: 'Like',
          value: eachCase.no_helpful,
        }}
        rightObject={{
          name: 'Answer',
          value: eachCase.no_answers,
        }}
        handleItemClick={handleDiscussionClick}
        source={`${source}-case-carousel`}
      />
    ))}
  </HorizontalMulSlider>
);

export default CasesCarousel;
