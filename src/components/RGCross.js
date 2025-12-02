import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PopulateDiscussion from './PopulateDiscussion';
import { getDiscussionswithFilters } from '../actions/discussion';

const RGCross = () => {
  const { selectedFilter, extraFilters } = useSelector(
    store => store.discussionReducer
  );
  const dispatch = useDispatch();

  function fetchDiscussions(extraParams) {
    let discussionFilters = extraFilters;
    if (selectedFilter.length > 0) {
      let selectedValue = selectedFilter;
      const hasNumber = /\d/;
      if (hasNumber.test(selectedValue)) {
        selectedValue = JSON.parse(selectedValue);
      }
      discussionFilters = [selectedValue, ...discussionFilters];
    }

    const filters = {
      discuss_filter: JSON.stringify(discussionFilters),
    };
    dispatch(
      getDiscussionswithFilters({
        ...extraParams,
        ...filters,
      })
    );
  }

  return (
    <div className="center-with-flex">
      <div className="col-xs-12 col-sm-8 col-md-8 col-lg-8 nopadding">
        <PopulateDiscussion
          fetchDiscussions={fetchDiscussions}
          source="cross-discuss-feed"
          showAdditionalFilters
        />
      </div>
    </div>
  );
};

export default RGCross;
