import React from 'react';
import ReactPlayer from 'react-player';

class NewsVideo extends React.Component {
  render() {
    return (
      <ReactPlayer url={this.props.content} className="video-player" controls />
    );
  }
}

export default NewsVideo;
