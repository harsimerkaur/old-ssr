import React from 'react';
import { Link } from 'react-router-dom';
import SpinningLoader from './SpinningLoader';
import DiscussionUserInfo from '../DiscussionUserInfo';
import Empty from '../icons/Empty';
import SearchNoResult from '../icons/SearchNoResult';
import { Mixpanel } from '../../mixpanel';

const SearchLoading = () => (
  <div className="search-results-loading">
    <SpinningLoader />
  </div>
);

function handleSearchUserClick(username) {
  Mixpanel.track('WebSearch', { action: 'clicked_user', query_name: username });
}

function getUser(user) {
  const userTagLine = user._specialty === null ? '' : user._specialty.name;
  return (
    <DiscussionUserInfo
      profilePic={user.image}
      displayName={user.name}
      userTagLine={userTagLine}
      username={user.username}
      alternateUsername={user.alternate_username}
      userWebFullUrl={user.user_web_full_url}
      isFollowing={user.is_following}
      leaderboardLevel={user.leaderboard_level}
      showFollowUnfollowButton={false}
      showDeleteDiscussion={false}
      fullname={user.fullname}
      asLink={false}
      hasBottomBorder={false}
    />
  );
}

function getResult(user) {
  const userJSX = getUser(user);
  if (user.alternate_username === '') {
    return (
      <div className="each-search-result" key={user.username}>
        {userJSX}
      </div>
    );
  }
  return (
    <Link
      to={`/doctor/${user.user_web_full_url}`}
      onClick={() => handleSearchUserClick(user.username)}
      className="each-search-result"
      key={user.username}
    >
      {userJSX}
      <div className="view-profile">View Profile</div>
    </Link>
  );
}

function getSearchPanelData(results, pageLoader) {
  return (
    <div className="search-results-data">
      <p className="search-results-title">{results.title}</p>
      {results.content.map(eachResult => {
        if (
          eachResult.content_type === 'recent_user' ||
          eachResult.content_type === 'more_user'
        ) {
          const user = eachResult[eachResult.content_type];
          return getResult(user);
        }
        if (eachResult.content_type === 'recent_query') {
          const query = eachResult[eachResult.content_type];
          return (
            <div
              className="each-search-result recent-search-query discussion-user"
              key={query.id}
            >
              <SearchNoResult />
              <div className="recent-search-query-text">{query.text}</div>
            </div>
          );
        }
        return null;
      })}
      {pageLoader && <SearchLoading />}
    </div>
  );
}

function getValidData(state) {
  if (state.term.length > 1) {
    if (state.iconType === 'loading') {
      return <SearchLoading />;
    }
    if (state.doctorResults && Object.keys(state.doctorResults).length > 0) {
      return getSearchPanelData(state.doctorResults, state.pageLoader);
    }
    return null;
  }
  if (state.mainLoader) {
    return <SearchLoading />;
  }
  if (Object.keys(state.recentSearches).length > 0) {
    return getSearchPanelData(state.recentSearches, state.pageLoader);
  }
  return (
    <Empty
      title="No recent searches"
      subtitle="Search Doctors on Curofy now..!"
    />
  );
}

function getMainPanelData(state) {
  switch (state.emptyType) {
    case 'RECENT_EMPTY':
      return (
        <Empty
          title="No recent searches"
          subtitle="Search Doctors on Curofy now..!"
        />
      );
    case 'FIRST_EMPTY':
      return (
        <Empty
          title="No search results"
          subtitle="Invite Doctors to Curofy..!"
        />
      );
    default:
      return getValidData(state);
  }
}

const SearchPanel = ({ state }) => {
  return <div className="search-results-panel">{getMainPanelData(state)}</div>;
};

export default SearchPanel;
