import React from 'react';
import { makeSuperScriptJSX, makeBoldJSX } from '../../helpers/stringParse';
import { routingLinks } from '../../helpers/routing';

const NewsPlainText = ({
  content,
  news_style: newsStyle,
  news_url: newsUrl = '',
}) => {
  function replaceBoldSuperScript() {
    const supered = makeSuperScriptJSX(content);
    const bolded = makeBoldJSX(supered);
    return bolded.replace(/(?:\r\n|\r|\n)/g, '<br/>');
  }

  const style = {
    color: `#${newsStyle.color}`,
    fontSize: `${newsStyle.font_size}px`,
    fontWeight: newsStyle.is_bold ? 'bold' : 'normal',
    fontStyle: newsStyle.is_italic ? 'italic' : 'normal',
    marginBottom: '10px',
  };

  const tagProps = {
    style,
    dangerouslySetInnerHTML: {
      __html: replaceBoldSuperScript(),
    },
  };

  if (newsUrl.trim().length > 0) {
    const url = routingLinks(newsUrl).returnedUrl;
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" {...tagProps} />
    );
  }

  return <div {...tagProps} />;
};

export default NewsPlainText;
