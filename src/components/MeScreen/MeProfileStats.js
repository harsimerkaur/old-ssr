import React from 'react';
import ProgressRings from '../icons/ProgressRings';
import '../../componentcss/meprofilestats.css';

// Logic from the Andorid code to maintain uniformity
function computeProgressColor(mSweepAngle) {
  const fraction = mSweepAngle / 100.0;

  const START_COLOR = 'FF5F12';
  const END_COLOR = '00AE31';

  const startColor = -41198;
  const endColor = -16732623;

  let sA = (startColor & 0xff000000) >>> 24;
  let sR = (startColor & 0x00ff0000) >>> 16;
  let sG = (startColor & 0x0000ff00) >>> 8;
  let sB = startColor & 0x000000ff;

  let eA = (endColor & 0xff000000) >>> 24;
  let eR = (endColor & 0x00ff0000) >>> 16;
  let eG = (endColor & 0x0000ff00) >>> 8;
  let eB = endColor & 0x000000ff;

  let a = parseInt(sA + (eA - sA) * fraction, 10);
  let r = parseInt(sR + (eR - sR) * fraction, 10);
  let g = parseInt(sG + (eG - sG) * fraction, 10);
  let b = parseInt(sB + (eB - sB) * fraction, 10);

  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

const MeProfileStats = ({ completePercent }) => {
  return (
    <div className="me-profile-completion">
      <ProgressRings
        percentage={completePercent}
        completeColor={computeProgressColor(completePercent)}
      />
      <span>Profile Completion</span>
    </div>
  );
};

export default MeProfileStats;
