import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import FAQ from '../basics/FAQ';
import { getColor } from '../../styled/variables';

const ListItem = styled.li`
  list-style-type: decimal;
`;

const LinkText = styled(Link)`
  &,
  &:hover,
  &:focus,
  &:active {
    color: ${({ theme }) => getColor(theme).base};
  }
`;

function getSearchAnswer(searchViewTitle, results) {
  return {
    question: `Who are the top ${results.length} ${searchViewTitle}?`,
    answerWrapper: 'div',
    answer: (
      <Fragment>
        Curofy’s top lists are not compiled by reviews, we compiled the top list
        by how other doctors recommended, how helpful they are and much more to
        the doctor&rsquo;s community, Here are the list
        <ol>
          {results.map(result => (
            <ListItem key={result.user.username}>
              {result.user.display_name}
            </ListItem>
          ))}
        </ol>
      </Fragment>
    ),
  };
}

function getSuggestions(city, results = []) {
  if (results.length === 0) {
    return null;
  }
  return {
    question: `Who are the top doctors in ${city}?`,
    answerWrapper: 'div',
    answer: (
      <Fragment>
        Here is the list of top doctors from various specialties.
        <ol>
          {results.map(result => (
            <ListItem key={result.username}>{result.display_name}</ListItem>
          ))}
        </ol>
      </Fragment>
    ),
  };
}

function findTopSpecialists(searchViewTitle, specialty) {
  const linkProps = {
    pathname: '/doctor_search',
    state: { source: 'city-specialty-faq' },
  };
  return {
    question: `How can I find the top ${searchViewTitle.split(' ')[0]}?`,
    answer: (
      <Fragment>
        Use Curofy <LinkText to={linkProps}>Doctor search</LinkText>, select
        &nbsp;{specialty} and the city you are searching for, you will get a
        list of relevant doctors with their education, qualification, doctors
        recommendation etc.
      </Fragment>
    ),
  };
}

const CitySpecFAQ = ({ navigationLinks, searchedDoctors, suggestions }) => {
  const [specialty, city] = Array.from(navigationLinks, ({ name }) => name);
  const { view_title: searchViewTitle, data: searched = [] } = searchedDoctors;
  const { data: suggested = [] } = suggestions;

  const faq = [
    getSearchAnswer(searchViewTitle, searched),
    getSuggestions(city, suggested),
    findTopSpecialists(searchViewTitle, specialty),
  ].filter(Boolean);

  if (faq.length === 0) {
    return null;
  }

  return <FAQ faqData={faq} />;
};

export default CitySpecFAQ;
