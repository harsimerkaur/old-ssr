import React, { Fragment, useEffect } from 'react';
import classnames from 'classnames';

const FeedTabs = ({ tabSelection, selectedTab, tabs }) => {
  let header = 0;
  let sticky = 0;
  const tabSelected = tab => {
    tabSelection(tab.toLowerCase());
  };

  function calculateOffsetTop() {
    header = document.getElementById('disease-page-tabs');
    sticky = header.offsetTop;
  }

  function handleScroll() {
    if (window.pageYOffset > sticky) {
      header.classList.add('sticky-tabs');
    } else {
      header.classList.remove('sticky-tabs');
    }
  }

  useEffect(() => {
    calculateOffsetTop();
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Fragment>
      <div id="disease-page-tabs" className="tabs-container">
        {tabs.map(tab => (
          <span
            role="tab"
            key={tab.id}
            onClick={() => tabSelected(tab.type)}
            className={classnames({
              'tab-text': true,
              'tab-active': selectedTab === tab.type,
            })}
          >
            {tab.name}
          </span>
        ))}
      </div>
    </Fragment>
  );
};

export default FeedTabs;
