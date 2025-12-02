import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import FAQ from '../basics/FAQ';
import { getColor } from '../../styled/variables';
import { MONTHS_IN_YEAR } from '../../constants/AppConstants';

const LinkText = styled(Link)`
  &,
  &:hover,
  &:focus,
  &:active {
    color: ${({ theme }) => getColor(theme).base};
  }
`;

function getAppointmentAnswer(displayName, fullname) {
  const linkProps = {
    pathname: '/doctor_search',
    search: `?query=${fullname.split(' ').join('-')}`,
    state: { source: 'profile-faq' },
  };
  return (
    <Fragment>
      Yes, you can&nbsp;
      <LinkText to={linkProps}>make an appointment online</LinkText> with&nbsp;
      {displayName} using Curofy. It’s simple, secure, and free.
    </Fragment>
  );
}

function getLanguageStrings(languages) {
  const spoken = languages.length === 0 ? [{ name: 'English' }] : languages;
  return `${spoken.map(lang => lang.name).join(', ')}`;
}

function getReadableDate(dateString) {
  const [year, month, day] = dateString.split('-').map(s => parseInt(s, 10));
  return `${day} ${MONTHS_IN_YEAR[month - 1]} ${year}`;
}

function getFaqLists(profile) {
  const {
    cross_tab_shown: crossTabShown,
    user,
    languages,
    experience,
    education,
  } = profile;
  const { display_name: displayName, fullname } = user;
  let faq = [];

  if (crossTabShown) {
    faq = [
      ...faq,
      {
        question: `Can I make an appointment with ${displayName} online?`,
        answer: getAppointmentAnswer(displayName, fullname),
      },
    ];
  }

  faq = [
    ...faq,
    {
      question: `What languages does ${displayName} speak?`,
      answer: `${displayName} speaks ${getLanguageStrings(languages)}.`,
    },
  ];

  if (experience.length > 0) {
    const {
      hospital,
      currently_working_here: isWorkingHere,
      post,
      start_date: startDate = '',
      end_date: endDate = '',
    } = experience[0];
    const workStatus = isWorkingHere ? 'works' : 'worked';
    const startingString =
      startDate.length === 0 ? '' : ` from ${getReadableDate(startDate)}`;
    const endingString =
      isWorkingHere || endDate.length === 0
        ? ''
        : ` to ${getReadableDate(endDate)}`;
    faq = [
      ...faq,
      {
        question: `What practice does ${displayName} work with?`,
        answer: `${displayName} ${workStatus} with ${hospital}${startingString}${endingString} as a ${post}.`,
      },
    ];
  }

  if (education.length > 0) {
    const {
      currently_working_here: isStudyingHere,
      institute,
      degree,
    } = education[0];
    const completionStatus = isStudyingHere ? 'is studying' : 'completed';
    faq = [
      ...faq,
      {
        question: `Where did ${displayName} study?`,
        answer: `${displayName} ${completionStatus} ${degree} from ${institute}.`,
      },
    ];
  }

  return faq;
}

const UserProfileFAQ = ({ profile }) => {
  const faqData = getFaqLists(profile);
  if (faqData.length === 0) {
    return null;
  }
  return <FAQ faqData={faqData} />;
};

export default UserProfileFAQ;
