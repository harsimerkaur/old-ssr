import React from 'react';

class NewsTags extends React.Component {
  getNewsTags() {
    return this.props.news_tags.map(function(tag, index, tags) {
      return (
        <span className="news-tags" key={tag}>
          {tag}{' '}
        </span>
      );
    });
  }

  render() {
    return (
      <div>
        <div className="row">
          <div className="col-xs-12 col-sm-12">
            <div>{this.getNewsTags()}</div>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsTags;
