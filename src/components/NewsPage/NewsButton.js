import React from 'react';
import '../../componentcss/newsbutton.css';

class NewsButton extends React.Component {
  constructor(props) {
    super(props);
    this._parseUrl = this._parseUrl.bind(this);
  }

  setButtons() {
    var that = this;
    return this.props.content.map(function(obj, index) {
      if (obj.action.includes('route://external')) {
        let url = obj.action.split('route://external?url=')[1];
        return (
          <a
            className="news_button"
            target="_blank"
            rel="noopener noreferrer"
            href={that._parseUrl(url)}
            key={'button_' + index}
          >
            {obj.text}
          </a>
        );
      } else return null;
    });
  }

  _parseUrl(url) {
    return decodeURIComponent(url);
  }
  render() {
    return <div>{this.setButtons()}</div>;
  }
}

export default NewsButton;
