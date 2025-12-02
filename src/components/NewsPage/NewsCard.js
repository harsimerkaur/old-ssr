import React, { useEffect, useState, useRef } from 'react';
import NewsBlockQoute from './NewsBlockQoute';
import NewsPlainText from './NewsPlainText';
import NewsTags from './NewsTags';
import NewsImage from './NewsImage';
import NewsVideo from './NewsVideo';
import NewsButton from './NewsButton';
import '../../componentcss/newscard.css';

const NewsCard = ({
  news,
  newsIndex,
  changeCurrentNewsInView,
  fetchNextNews,
}) => {
  const [callForApi, setCallForApi] = useState(false);
  const [heightOfCard, setHeightOfCard] = useState(0.0);
  const newscard = useRef(null);

  useEffect(() => {
    function checkNewsCardVisibilty() {
      return (
        window.scrollY > newscard.current.offsetTop + 10 &&
        window.scrollY < newscard.current.offsetTop + heightOfCard
      );
    }
    function handleScrollOfCard() {
      const isCardVisible = checkNewsCardVisibilty();
      if (isCardVisible) {
        if (callForApi === false) {
          setCallForApi(true);
          fetchNextNews();
        }
        changeCurrentNewsInView(newsIndex);
      }
    }
    window.addEventListener('scroll', handleScrollOfCard);
    return () => {
      window.removeEventListener('scroll', handleScrollOfCard);
    };
  });

  useEffect(() => {
    const { height } = newscard.current.getBoundingClientRect();
    setHeightOfCard(height);
  }, []);

  function newsImageLoaded(event) {
    setHeightOfCard(heightOfCard + event.target.getBoundingClientRect().height);
  }

  function categoriseNews(obj, i) {
    if (obj.type === 'blocked_quote') {
      return (
        <NewsBlockQoute
          key={i}
          content={obj.content}
          news_style={obj.style}
          news_url={obj.url}
        />
      );
    }
    if (obj.type === 'text') {
      return (
        <NewsPlainText
          key={i}
          content={obj.content}
          news_style={obj.style}
          news_url={obj.url}
        />
      );
    }
    if (obj.type === 'image') {
      return (
        <NewsImage
          key={i}
          content={obj.content}
          news_style={obj.style}
          imageLoadedAction={newsImageLoaded}
        />
      );
    }
    if (obj.type === 'video') {
      return <NewsVideo key={i} content={obj.content} />;
    }
    if (obj.type === 'button') {
      return <NewsButton key={i} content={obj.content} />;
    }
  }

  return (
    <div className="outer-cover-margin" ref={newscard}>
      <div className="news-image-section">
        <img
          src={news.feature_image}
          alt={news.title}
          className="news-image-main"
          onLoad={newsImageLoaded}
        />
      </div>
      <div className="news_section">
        <div className="news-publishing-details clearfix">
          <span style={{ float: 'left', display: 'inline-flex' }}>
            <i className="fa fa-rss" aria-hidden="true" />
            <p className="author-details">{news.author}</p>
          </span>
          <span style={{ float: 'right', display: 'inline-flex' }}>
            <i className="fa fa-calendar" aria-hidden="true" />
            <p className="publishing-date">{news.published_on}</p>
          </span>
        </div>

        <div className="news-header-top">
          <h1 className="news-header">{news.title}</h1>
        </div>

        <div className="news-tags-sec">
          <NewsTags news_tags={news.tags} />
        </div>

        <div style={{ display: 'flex', marginBottom: '24px' }}>
          <div className="news-share-details">Shares : {news.shares}</div>
          <div className="share-div">
            {news.share_info !== undefined &&
              JSON.stringify(news.share_info).length > 2 && (
                <a
                  style={{ fontSize: '28px' }}
                  href={`https://www.facebook.com/sharer/sharer.php?u=${news.share_info.facebook.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa fa-facebook-official fb-share-image" />
                </a>
              )}
            {news.share_info !== undefined &&
              JSON.stringify(news.share_info).length > 2 && (
                <a
                  style={{ fontSize: '28px' }}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://api.whatsapp.com/send?text=${news.share_info.whatsapp.text}`}
                  data-text={news.share_info.whatsapp.text}
                  data-action="share/whatsapp/share"
                >
                  <i className="fa fa-whatsapp wa-share-image" />
                </a>
              )}
          </div>
        </div>

        <div className="news-content-section">
          {news.content.map(categoriseNews)}
        </div>
        <div className="news-source-link">
          <a
            href={news.original_link}
            target="_blank"
            rel="noopener noreferrer"
            className="read-story"
          >
            {news.link_text}
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
