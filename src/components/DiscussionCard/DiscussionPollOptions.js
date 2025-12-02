import React from 'react';
import { useDispatch } from 'react-redux';
import TickIcon from '../icons/TickIcon';
import { voteForPollAction } from '../../actions/discussion';
import '../../componentcss/discussion_poll_options.css';

/*
Props:
pollAnswered: boolean,
pollOptions: Array<PollOption>,
discussionId: string,
togglePopup: string => void,

PollOption:
  text: string,
  no_votes: number,
  option_id: number,
  voted?: boolean,
*/

const DiscussionPollOptions = ({
  discussionId,
  pollAnswered = false,
  pollOptions,
  togglePopup,
}) => {
  const dispatch = useDispatch();

  function voteForPoll(e) {
    // toggle popup for not logged in
    togglePopup('vote this poll');
    // poll is not answered as yet
    if (pollAnswered === false) {
      e.stopPropagation();
      e.preventDefault();
      dispatch(
        voteForPollAction({
          option_id: e.currentTarget.dataset.id,
          discussionId,
        })
      );
    }
  }

  const totalVotes = pollOptions.reduce(
    (accumulator, singlePoll) => accumulator + singlePoll.no_votes,
    0
  );

  const renderedPollOptions = pollOptions.map(poll => ({
    ...poll,
    no_votes: (poll.no_votes * 100) / totalVotes,
  }));

  return (
    <section className="discussion-polls-section">
      <ul className="discussion-polls-list">
        {renderedPollOptions.map(poll => {
          const progressWidth = pollAnswered ? `${poll.no_votes}%` : '0';
          return (
            <li
              key={poll.option_id}
              data-id={poll.option_id}
              className={`discussion-poll-item-${pollAnswered.toString()}`}
              onClick={voteForPoll}
              role="menuitem"
            >
              <span
                className="discussion-poll-shade"
                style={{ width: progressWidth }}
              />
              <span>
                {poll.text}
                {Object.prototype.hasOwnProperty.call(poll, 'voted') &&
                  poll.voted && <TickIcon />}
              </span>
              {pollAnswered && <span>{poll.no_votes.toFixed(0)}%</span>}
            </li>
          );
        })}
      </ul>
      <span>
        {totalVotes} Vote{totalVotes !== 1 && 's'}
      </span>
    </section>
  );
};

export default DiscussionPollOptions;
