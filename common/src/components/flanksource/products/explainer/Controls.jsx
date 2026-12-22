import React from 'react';
import { FaPause, FaPlay, FaRedo } from 'react-icons/fa';

export default function Controls({ state, dispatch, label }) {
  const { playing, step, count } = state;
  const ended = !playing && step === count - 1;
  const [Icon, text, action] = playing ? [FaPause, 'Pause', 'pause'] : ended ? [FaRedo, 'Replay', 'play'] : [FaPlay, 'Play', 'play'];
  return <div className="flex items-center gap-3">
    <button type="button" onClick={() => dispatch({ type: action })} aria-label={`${text}: ${label}`}
      className="fs-focus flex cursor-pointer items-center gap-2 rounded-lg border border-solid border-ink-600 bg-ink-900 px-3 py-2 font-inter text-[13px] text-ink-100 hover:border-ink-500">
      <Icon size={11} aria-hidden="true" />{text}
    </button>
    <span className="font-fira text-xs text-ink-400">Step {step + 1} of {count}</span>
  </div>;
}
