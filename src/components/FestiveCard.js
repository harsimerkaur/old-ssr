import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useHistory } from 'react-router-dom';
import { routingLinks } from '../helpers/routing';
import { Mixpanel } from '../mixpanel';
import { getColor } from '../styled/variables';

const FestiveCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => getColor(theme).background.paper};
  padding: 0 0 16px;
  border-radius: 2px;
  margin: 1rem 0;
`;
const FestiveCardImgHolder = styled.div``;
const FestiveCardImage = styled.img`
  width: 100%;
  border-radius: 4px;
`;
const CardMessage = styled.div`
  display: flex;
  flex-direction: column;
  border-bottom: solid 1px ${({ theme }) => getColor(theme).divider};
  padding: 0.5rem;
  text-align: center;
`;
const MessageTitle = styled.span`
  font-weight: 600;
  font-size: 16px;
  font-weight: 600;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.5;
  letter-spacing: normal;
  text-align: center;
  color: ${({ theme }) => getColor(theme).text.black};
`;
const MessageBody = styled.p`
  font-size: 12px;
  font-weight: normal;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.33;
  letter-spacing: normal;
  text-align: center;
  color: ${({ theme }) => getColor(theme).text.black};
`;
const DownloadLink = styled.a``;
const DownloadButton = styled.div`
  color: ${({ theme }) => getColor(theme).base};
  font-size: 13px;
  font-weight: 500;
  font-stretch: normal;
  font-style: normal;
  line-height: 1.38;
  letter-spacing: normal;
  text-align: center;
  padding: 1rem 0 0;
  text-align: center;
  text-transform: uppercase;
  cursor: pointer;
`;

function FestiveCard({
  id = '',
  image = '',
  message = { body: '', title: '' },
  button = { text: 'DOWNLOAD YOUR SHAREABLE FILE', route: '' },
}) {
  const [fetching, setFetching] = useState(false);
  const history = useHistory();
  const download = () => {
    if (!image) {
      throw new Error('Resource URL not provided! You need to provide one');
    }
    if (fetching) {
      return;
    }
    setFetching(true);
    fetch(image)
      .then(response => response.blob())
      .then(blob => {
        setFetching(false);
        const blobURL = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobURL;
        a.style = 'display: none';

        if (message && message.title.length) a.download = message.title;
        document.body.appendChild(a);
        a.click();
      })
      .catch();
  };

  function handleFestiveCTA() {
    if (button.route) {
      Mixpanel.track('FestiveCard', {
        action: 'route',
        id,
        title: message.title,
      });
      const { returnedUrl, external } = routingLinks(button.route);
      if (external) {
        window.open(returnedUrl);
      } else {
        history.push(returnedUrl);
      }
    } else {
      download();
      Mixpanel.track('FestiveCard', {
        action: 'download',
        id,
        title: message.title,
      });
    }
  }

  const handleIntersect = () => {
    Mixpanel.track('FestiveCard', {
      action: 'show',
      id,
      title: message.title,
    });
  };

  useEffect(() => {
    const options = {
      rootMargin: '0px',
      threshold: 1.0,
    };

    const observer = new IntersectionObserver(handleIntersect, options);
    const target = document.getElementById(`festive-card-container`);
    if (target) {
      observer.observe(target);
    }
  }, []);

  return (
    <FestiveCardContainer id="festive-card-container">
      <FestiveCardImgHolder onClick={() => handleFestiveCTA()}>
        <FestiveCardImage id="imageid" src={image} />
      </FestiveCardImgHolder>
      {message && message.body ? (
        <CardMessage>
          <MessageTitle>{message.title}</MessageTitle>
          <MessageBody>{message.body}</MessageBody>
        </CardMessage>
      ) : null}
      <DownloadLink onClick={() => handleFestiveCTA()}>
        <DownloadButton>{button.text}</DownloadButton>
      </DownloadLink>
    </FestiveCardContainer>
  );
}

export default FestiveCard;
