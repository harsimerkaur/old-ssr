import React from 'react';
import '../../componentcss/homepagevideo.css';

const HomePageVideo = () => (
  <div className="col-xs-12 col-sm-12 nopadding clearfix">
    <div className="section how">
      <div className="container">
        <div className="align-center">
          <h2 className="fadeInDown">How Curofy Works?</h2>
          <div className="mac">
            <div className="videoDiv">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/Ix7dgN-LIOc?autoplay=1"
                  title="How Curofy Works?"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default HomePageVideo;
