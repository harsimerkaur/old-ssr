import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import CrossIcon from '../CrossIcon';
import { clearDiscussions } from '../../actions/discussion';
import { getColor, mediaSizes, feedCardPadding } from '../../styled/variables';
import { hexToRgb } from '../../styled/helpers';
import { Mixpanel } from '../../mixpanel';

const OverflowArea = styled.div`
  overflow-x: auto;
  margin-bottom: 20px;
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: nowrap;
  @media only screen and (max-width: ${mediaSizes.medium}) {
    margin-left: ${feedCardPadding.mobile};
    margin-right: ${feedCardPadding.mobile};
  }
`;

const Button = styled.button`
  margin-right: 8px;
  color: ${({ theme }) => getColor(theme).base};
  background-color: ${({ theme }) => getColor(theme).background.paper};
  border-radius: 4px;
  border: 1px solid ${({ theme }) => getColor(theme).divider};
  outline: 0;
  font-weight: 600;
  font-size: 14px;
  padding: 4px 8px;
  white-space: nowrap;
  display: flex;
  align-items: center;
  &:hover {
    background-color: ${({ theme }) =>
      hexToRgb(getColor(theme).background.paper, 0.4)};
  }
  &[data-selected='false'] {
    transition: background-color 0.4s ease;
  }
  &[data-selected='true'] {
    background-color: ${({ theme }) => getColor(theme).base};
    color: ${({ theme }) => getColor(theme).background.paper};
    border: 0;
  }
  &:last-of-type {
    margin-right: 0;
  }
  svg {
    margin-left: 8px;
    height: 10px;
    width: 10px;
    display: none;
    line {
      stroke: ${({ theme }) => getColor(theme).background.paper};
      stroke-width: 8px;
    }
  }
  &[data-selected='true'] svg {
    display: block;
  }
`;

const AdditionalFiltersView = () => {
  const { filters, extraFilters } = useSelector(
    store => store.discussionReducer
  );
  const dispatch = useDispatch();
  const [selectedFilterId, setSelectedFilterId] = useState(0);

  const additionalFilter = filters.filter(
    eachFilter => eachFilter.tab_name === 'Additional Filter'
  );

  const { tags = [] } = additionalFilter[0] || {};

  useEffect(() => {
    /* There was some previously selected additional filter by the user,
    user then changed the specialty from dropdown, means clear the selected additional filter.
     */
    if (extraFilters.length === 0 && selectedFilterId !== 0) {
      setSelectedFilterId(0);
    } else {
      const { filter_id: preSelectedFilterId = selectedFilterId } =
        tags.find(eachTag => eachTag.is_selected) || {};
      setSelectedFilterId(extraFilters[0] || preSelectedFilterId);
    }
  }, [extraFilters]);

  function handleTagClick(filterId, tabName, tabIndex) {
    if (filterId !== selectedFilterId) {
      Mixpanel.track('NewsFeedScreen', {
        action: 'additional_filter_click',
        screen: 'newsfeed',
        tab_name: tabName,
        tab_index: tabIndex,
      });
    }
    dispatch({
      type: 'SET_EXTRA_FILTER',
      payload: {
        extraFilters: selectedFilterId === filterId ? [] : [filterId],
      },
    });
    dispatch(clearDiscussions());
  }

  if (tags.length === 0) {
    return null;
  }

  return (
    <OverflowArea>
      {tags.map((eachTag, index) => (
        <Button
          key={eachTag.name}
          onClick={() => handleTagClick(eachTag.filter_id, eachTag.name, index)}
          data-selected={selectedFilterId === eachTag.filter_id}
        >
          {eachTag.name}
          <CrossIcon />
        </Button>
      ))}
    </OverflowArea>
  );
};

export default AdditionalFiltersView;
