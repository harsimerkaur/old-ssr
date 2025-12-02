import React from 'react';

class NewsImage extends React.Component {
  render() {
    return (
      <div className="news-image-inside">
        {this.props.content.map((obj, index) => (
          <img
            key={'image_' + index}
            src={obj.url}
            alt="Curofy News image"
            style={{ width: '100%' }}
            onLoad={this.props.imageLoadedAction}
          />
        ))}
      </div>
    );
  }
}

export default NewsImage;
