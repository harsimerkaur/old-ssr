import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { changeFilter } from '../../actions/discussion';
import { Mixpanel } from '../../mixpanel';

const getTextWidth = (text, font) => {
  // re-use canvas object for better performance
  const canvas =
    getTextWidth.canvas ||
    (getTextWidth.canvas = document.createElement('canvas'));
  const context = canvas.getContext('2d');
  context.font = font;
  const metrics = context.measureText(text);
  return metrics.width;
};

const Tags = ({ tags, discussionId }) => {
  const { RGFeed } = useSelector(store => store.authenticationReducer);
  const [renderTagsCount, setRenderTagsCount] = useState(0);
  const [allTags, setAllTags] = useState([]);
  const [shouldShowAllTags, setShouldShowAllTags] = useState(RGFeed);
  const discussionSpecialty = useRef(null);
  const dispatch = useDispatch();

  function selectFilter(e, tag) {
    e.stopPropagation();
    if (tag.type == 'specialty') dispatch(changeFilter(tag.tag_id, false));
    Mixpanel.track('NewsFeedScreen', {
      action: 'click_tag',
      tag_name: tag.name,
      discuss_id: discussionId,
    });
  }

  function tagLinkTo(tag) {
    return `/cases/${encodeURIComponent(
      tag.name.toLowerCase().replace(/\s/g, '-')
    )}`;
  }

  function getTags() {
    // total width in px of tags that will be rendered
    let totalTagsWidth = 0;
    // no of tags that will be rendered
    let newRenderTagsCount = 0;
    // array of all tags, rendered + not-rendered
    const newAllTags = [];
    // filter only those which are specialty, extra maybe eg: disease
    const specialtyTags = tags.filter(tag => tag.type === 'specialty');
    specialtyTags.forEach(tag => {
      let tagSpan = null;
      if (RGFeed) {
        tagSpan = (
          <span
            role="button"
            onClick={e => e.stopPropagation()}
            key={tag.tag_id}
            className="specialties-each-tag"
          >
            {tag.name}
          </span>
        );
      } else {
        tagSpan = (
          <Link
            // to={`/cases/${encodeURIComponent(
            //   tag.name.toLowerCase().replace(/\s/g, '-')
            // )}`}
            to={() => tagLinkTo(tag)}
            onClick={e => selectFilter(e, tag)}
            key={tag.tag_id}
            className="specialties-each-tag"
          >
            {tag.name}
          </Link>
        );
      }
      const tagSize = getTextWidth(`${tag.name} | `, 'normal 12px arial');
      totalTagsWidth += tagSize;
      if (totalTagsWidth < discussionSpecialty.current.offsetWidth) {
        newRenderTagsCount += 1;
      }
      newAllTags.push(tagSpan);
    });
    setAllTags(newAllTags);
    setRenderTagsCount(newRenderTagsCount);
  }

  useEffect(() => {
    getTags();
  }, [tags]);

  function showMoreTagsClick(e) {
    e.stopPropagation();
    setShouldShowAllTags(true);
  }

  const moreCountSpan = (
    <span
      role="presentation"
      onClick={showMoreTagsClick}
      className="specialties-each-tag"
      key="more-count"
    >
      +{allTags.length - renderTagsCount}
    </span>
  );
  let renderedTags = [];
  if (shouldShowAllTags) {
    renderedTags = allTags;
  } else {
    renderedTags =
      allTags.length - renderTagsCount <= 0
        ? allTags
        : [...allTags.slice(0, renderTagsCount), moreCountSpan];
  }
  return (
    <div className="discussion-specialty" ref={discussionSpecialty}>
      {renderedTags}
    </div>
  );
};

export default Tags;
