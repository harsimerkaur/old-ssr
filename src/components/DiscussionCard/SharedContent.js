import React from 'react';
import styled from 'styled-components';
import { getColor } from '../../styled/variables';

const SharedWrapper = styled.div`
  margin-top: 16px;
  border: 1px solid ${({ theme }) => getColor(theme).divider};
`;

const ContentLink = styled.a`
  display: block;
`;

const Image = styled.div`
  width: 100%;
  height: 300px;
  background-size: cover;
  background-repeat: no-repeat;
  background-image: ${props => `url(${props['data-url']})`};
`;

const LinkDetails = styled.div`
  background-color: ${({ theme }) => getColor(theme).divider};
  padding: 12px 12px 8px;
`;

const LinkTitle = styled.h6`
  margin: 0 0 8px;
  color: ${({ theme }) => getColor(theme).text.primary};
  font-size: 16px;
  font-weight: 600;
`;

const LinkUrl = styled.p`
  margin: 0;
  color: ${({ theme }) => getColor(theme).text.secondary};
  font-size: 12px;
  word-break: break-word;
`;

function SharedContent({ sharedContent }) {
  if (sharedContent.content_url.includes('route:')) {
    return null;
  }
  const backgroundImageUrl =
    sharedContent.image_url !== null && sharedContent.image_url.length > 0
      ? sharedContent.image_url
      : 'https://media.curofy.com/a24ffdb2d4102e325f90dcea6a7c84f1.jpg';

  return (
    <SharedWrapper className="discussion-shared-content">
      <ContentLink
        href={sharedContent.content_url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image data-url={backgroundImageUrl} />
        <LinkDetails>
          {sharedContent &&
            sharedContent.title &&
            sharedContent.title.length > 0 && (
              <LinkTitle>{sharedContent.title}</LinkTitle>
            )}
          <LinkUrl>{sharedContent.content_url}</LinkUrl>
        </LinkDetails>
      </ContentLink>
    </SharedWrapper>
  );
}

export default SharedContent;
