import React, { Fragment, useEffect } from 'react';
import Loadable from 'react-loadable';
import { useSelector, useDispatch } from 'react-redux';
import StartDiscussionWebNotStarted from './StartDiscussionWebNotStarted';
import { toggleStartDiscussion } from '../../actions/extras';
import '../../componentcss/startdiscussionweb.css';

const StartDiscussionWebStarted = Loadable({
  loader: () =>
    import(
      /* webpackChunkName: "startdiscwebstart" */ './StartDiscussionWebStarted'
    ),
  loading: () => null,
  modules: ['./StartDiscussionWebStarted'],
  webpack: () => [require.resolveWeak('./StartDiscussionWebStarted')],
});

const StartDiscussionWeb = ({ profile, startCaseTitle }) => {
  const { showStartDiscussion } = useSelector(store => store.extrasReducer);
  const dispatch = useDispatch();

  useEffect(() => {
    StartDiscussionWebStarted.preload();
  }, []);

  function hideStartDiscussion() {
    dispatch(toggleStartDiscussion(false));
  }

  return (
    <Fragment>
      <div
        className={
          showStartDiscussion
            ? 'post_case_body post_case_body_shown'
            : 'post_case_body'
        }
        role="presentation"
        onClick={hideStartDiscussion}
      />
      {showStartDiscussion ? (
        <StartDiscussionWebStarted profile={profile} />
      ) : (
        <StartDiscussionWebNotStarted
          profile={profile}
          startCaseTitle={startCaseTitle}
        />
      )}
    </Fragment>
  );
};

export default StartDiscussionWeb;
