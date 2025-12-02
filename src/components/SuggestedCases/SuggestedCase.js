import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useSelector } from 'react-redux';
import { getColor } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';
import { Mixpanel } from '../../mixpanel';

// border-bottom: 1px solid #eceff1;
const CaseLink = styled(Link)`
  display: block;
  padding: 12px 16px;
  border-bottom: 1px solid ${({ theme }) => getColor(theme).divider};
`;

const CaseImageWrapper = styled.div`
  position: relative;
  background: ${({ theme }) => getColor(theme).divider};
  background-size: cover;
  background-position: center;
  margin-bottom: 6px;
  width: 100%;
`;

// 16 : 9 aspect ratio hack: https://css-tricks.com/aspect-ratio-boxes
const CaseImage = styled.div`
  width: 100%;
  overflow: hidden;
  height: 0;
  padding-top: calc(9 / 16 * 100%);
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  background-image: ${({ url }) => `url(${url})`};
`;

const CaseImageOverlay = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) =>
    hexToRgb(getColor(theme).background.paper, 0.95)};
  border: 1px solid
    ${({ theme }) => hexToRgb(getColor(theme).background.default, 0.9)};
  color: ${({ theme }) => getColor(theme).text.primary};
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  font-weight: bold;
  font-size: 18px;
  cursor: none;
  pointer-events: none;
  z-index: 2;
`;

const CaseText = styled.p`
  display: block; /* Fallback for non-webkit */
  display: -webkit-box;
  width: 100%;
  max-height: calc(
    15px * 1.3 * 2
  ); /* $font-size*$line-height*$lines-to-show; - Fallback for non-webkit */
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => getColor(theme).text.primary};
  line-height: 1.3;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  word-break: break-word;
`;

const CaseUser = styled.div`
  font-size: 12px;
  color: ${({ theme }) => getColor(theme).text.secondary};
`;

const CaseLikesAnswers = styled(CaseUser)`
  display: flex;
  flex-direction: row;
`;

const CaseLikes = styled.div`
  margin-right: 4px;
`;

function SuggestedCase({ suggestedCase, sourceType, discussionInViewId }) {
  const { OtpVerified } = useSelector(store => store.authenticationReducer);

  const { discussion_id: suggestedCaseId } = suggestedCase;
  const linkProps = {
    pathname: `/discussion/${suggestedCaseId}`,
    state: { source: `${sourceType}-suggested-case` },
  };

  function openSuggestedCase() {
    Mixpanel.track('NewsFeedScreen', {
      action: 'suggested_case_open',
      screen: 'detailscreen',
      suggested_discuss_id: suggestedCaseId,
      discuss_id: discussionInViewId,
      type: sourceType,
    });
  }

  return (
    <CaseLink to={linkProps} onClick={openSuggestedCase}>
      {suggestedCase.images.length > 0 && (
        <CaseImageWrapper>
          <CaseImage url={suggestedCase.images[0].url} />
          {!OtpVerified && (
            <CaseImageOverlay
              onClick={e => e.stopPropagation()}
              role="presentation"
            >
              Login to View the image
            </CaseImageOverlay>
          )}
        </CaseImageWrapper>
      )}
      <CaseText>{suggestedCase.full_description}</CaseText>
      <CaseUser>{suggestedCase.user.display_name}</CaseUser>
      <CaseLikesAnswers>
        <CaseLikes>
          {suggestedCase.no_helpful}{' '}
          {suggestedCase.no_helpful > 1 ? 'Likes' : 'Like'}
        </CaseLikes>
        <div>
          {suggestedCase.no_answers}{' '}
          {suggestedCase.no_answers > 1 ? 'Answers' : 'Answer'}
        </div>
      </CaseLikesAnswers>
    </CaseLink>
  );
}

export default SuggestedCase;
