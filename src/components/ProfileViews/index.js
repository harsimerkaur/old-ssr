import React, { Fragment } from 'react';
import styled from 'styled-components';
import LoaderPlaceholder from '../LoaderPlaceholder';
import RightMostSideLoading from '../RightMostSideLoading';
import ProfileViewsHelmet from './ProfileViewsHelmet';
import SideCounts from './SideCounts';
import ViewsBody from './ViewsBody';
import IncreaseViews from './IncreaseViews';
import { useViewsFetch } from './helpers';
import { tryFn } from '../../helpers/helperFunctions';
import { getColor } from '../../styled/variables';
import '../../stylesheets/profileviews.scss';

const TotalViewsWrapper = styled.div`
  padding-right: 0;
`;

const ProfileViewsContainer = styled.div`
  border-radius: 2px;
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border: solid 1px #dedede;
`;

const ProfileViews = ({ location }) => {
  const source = tryFn(() => location.state.source, 'direct');
  const viewsList = useViewsFetch(source);

  if (viewsList && Object.keys(viewsList).length === 0) {
    return (
      <Fragment>
        <TotalViewsWrapper className="col-sm-3 col-md-3 col-lg-3 hidden-xs">
          <RightMostSideLoading />
        </TotalViewsWrapper>
        <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
          <LoaderPlaceholder />
        </div>
        <div className="col-sm-3 col-md-3 col-lg-3 hidden-xs">
          <RightMostSideLoading />
        </div>
      </Fragment>
    );
  }

  return (
    <Fragment>
      <ProfileViewsHelmet />
      <div className="side-counts-wrapper hidden-xs">
        <SideCounts webCount={viewsList.title1} appCount={viewsList.title2} />
      </div>
      <ProfileViewsContainer className="profile-views-container">
        <ViewsBody viewsList={viewsList} />
      </ProfileViewsContainer>
      <div className="increase-views-wrapper hidden-xs">
        <IncreaseViews />
      </div>
    </Fragment>
  );
};

export default ProfileViews;
