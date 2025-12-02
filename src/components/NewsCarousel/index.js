import React from 'react';
import HorizontalMulSlider from '../HorizontalMulSlider';
import CarouselItem from '../HorizontalMulSlider/CarouselItem';

const NewsCarousel = ({ news, headerData, startIndex, handleNewsClick }) => (
  <HorizontalMulSlider headerData={headerData} startIndex={startIndex}>
    {news.map(eachNews => (
      <CarouselItem
        key={eachNews.id}
        carouselId={eachNews.id}
        carouselLink={`/news/${eachNews.id}`}
        carouselImages={[
          {
            url: eachNews.feature_image,
            height: 1,
            width: 1,
          },
        ]}
        carouselDescription={eachNews.description}
        carouselAuthor={eachNews.author}
        leftObject={{
          name: 'Read',
          value: eachNews.reads,
        }}
        rightObject={{
          name: 'Share',
          value: eachNews.shares,
        }}
        handleItemClick={handleNewsClick}
      />
    ))}
  </HorizontalMulSlider>
);

export default NewsCarousel;
