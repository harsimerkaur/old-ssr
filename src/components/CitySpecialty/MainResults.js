import React, { Fragment } from 'react';
import Breadcrumbs from '../basics/Breadcrumbs';
import UserDetailsCard from '../UserDetailsCard';
import Paginator from '../Paginator';
import { hrefBuilder, formLinkFromSpecialtyCity } from './helpers';
import { numberWithCommas } from '../../helpers/helperFunctions';

function addPathToObject(navigationLinks) {
  return navigationLinks.map(navigation => ({
    ...navigation,
    getPath: formLinkFromSpecialtyCity,
  }));
}

const MainResults = ({
  navigationLinks,
  searchedDoctors,
  totalSearchResults,
  pageCount,
  page,
  handlePageClick,
  bookAppointmentSource = 'direct',
}) => (
  <Fragment>
    <div className="city-specialty-title-counts">
      <p>
        {numberWithCommas(totalSearchResults)} Result
        {totalSearchResults > 1 ? 's' : ''} for
      </p>
      <h1>{searchedDoctors.view_title}</h1>
      <Breadcrumbs
        navigationLinks={addPathToObject(navigationLinks)}
        source="doctors-listing-breadcrumb"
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
      hrefBuilder={hrefBuilder}
    />
  </Fragment>
);

export default MainResults;
