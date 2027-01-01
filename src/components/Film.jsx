import React, { useRef, useState } from "react";

// Shows a poster until the guest chooses to play, so no video data is used before then.
export default function Film({ src, poster, label, className = "" }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  function play() {
    setStarted(true);
    ref.current.play().catch(() => {});
    ref.current.focus();
  }

  function pauseOthers() {
    setStarted(true);
    document.querySelectorAll("video").forEach((video) => { if (video !== ref.current) video.pause(); });
  }

  return <div className={`film ${className}`}>
    <video ref={ref} src={src} poster={poster} controls={started} tabIndex={started ? 0 : -1} playsInline preload="none" aria-label={label} onPlay={pauseOthers} />
    {!started && <button type="button" className="film-play" onClick={play} aria-label={`Play film: ${label}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" /></svg></button>}
  </div>;
}
