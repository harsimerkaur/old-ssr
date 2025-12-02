import React, { Fragment } from 'react';
import Breadcrumbs from '../basics/Breadcrumbs';
import UserDetailsCard from '../UserDetailsCard';
import Paginator from '../Paginator';
import { hrefBuilder } from './helpers';
import { numberWithCommas } from '../../helpers/helperFunctions';

const MainResults = ({
  navigationLinks,
  searchedDoctors,
  totalSearchResults,
  pageCount,
  page,
  handlePageClick,
  bookAppointmentSource = 'direct',
  searchedTerm = '',
}) => {
  function getTotalSearchResults() {
    if (totalSearchResults === 0) {
      return '';
    }
    return `${numberWithCommas(totalSearchResults)} Result${
      totalSearchResults > 1 ? 's' : ''
    } for `;
  }
  return (
    <Fragment>
      <div className="city-specialty-title-counts">
        <h1 className="doctor-search-results-text">
          {getTotalSearchResults()}
          <strong>{searchedDoctors.view_title}</strong>
        </h1>
        <Breadcrumbs
          navigationLinks={navigationLinks}
          source="doctors-search-breadcrumb"
        />
      </div>
      <div className="city-specialty-mapping">
        {searchedDoctors.data.map(details => (
          <UserDetailsCard
            key={details.user.username}
            profilePic={details.image}
            displayName={details.user.display_name}
            userTagLine={details.user.speciality}
            username={details.user.username}
            alternateUsername={details.user.alternate_username}
            userWebFullUrl={details.user_web_full_url}
            fullname={details.user.fullname}
            locality={details.user.locality}
            followersCount={details.followers_count}
            experience={details.experience}
            education={details.education}
            recommendation={details.recommended_users_count}
            languages={details.languages}
            crossTabShown={details.cross_tab_shown}
            bookAppointmentSource={bookAppointmentSource}
          />
        ))}
      </div>
      {searchedTerm.length > 0 && (
        <Paginator
          breakLabel="..."
          breakClassName="break-me"
          pageCount={pageCount}
          marginPagesDisplayed={2}
          pageRangeDisplayed={5}
          onPageChange={handlePageClick}
          containerClassName="pagination"
          subContainerClassName="pages pagination"
          activeClassName="active"
          initialPage={parseInt(page, 10) - 1}
          disableInitialCallback
          hrefBuilder={nextPage => hrefBuilder(searchedTerm, nextPage)}
        />
      )}
    </Fragment>
  );
};

export default MainResults;
