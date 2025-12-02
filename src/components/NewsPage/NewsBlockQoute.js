import React from 'react';

class NewsBlockQoute extends React.Component {
  render() {
    let style = {
      fontWeight: this.props.news_style.is_bold ? 'bold' : 'normal',
      fontStyle: this.props.news_style.is_italic ? 'italic' : 'normal',
      fontSize: this.props.news_style.font_size,
      color: '#' + this.props.news_style.color,
      marginBottom: 10 + 'px',
    };
    return (
      <div>
        <blockquote style={style}>{this.props.content}</blockquote>
      </div>
    );
  }
}

export default NewsBlockQoute;
