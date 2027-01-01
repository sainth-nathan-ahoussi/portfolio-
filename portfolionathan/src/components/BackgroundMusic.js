import React, { useEffect, useRef, useState } from 'react';

const PREF_KEY = 'portfolio-musique';
const VOLUME_KEY = 'portfolio-musique-volume';
const DEFAULT_VOLUME = 0.25;

const BackgroundMusic = () => {
  const audioRef = useRef(null);
  const fadeRef = useRef(null);
  const startedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(() => {
    const saved = parseFloat(localStorage.getItem(VOLUME_KEY));
    return Number.isFinite(saved) ? Math.min(1, Math.max(0, saved)) : DEFAULT_VOLUME;
  });
  const volumeRef = useRef(volume);
  volumeRef.current = volume;

  const fadeTo = (target, done) => {
    const audio = audioRef.current;
    if (!audio) return;
    clearInterval(fadeRef.current);
    fadeRef.current = setInterval(() => {
      const step = 0.02;
      if (Math.abs(audio.volume - target) <= step) {
        audio.volume = target;
        clearInterval(fadeRef.current);
        if (done) done();
      } else {
        audio.volume += audio.volume < target ? step : -step;
      }
    }, 60);
  };

  const start = () => {
    const audio = audioRef.current;
    if (!audio || startedRef.current) return;
    startedRef.current = true;
    audio.volume = 0;
    audio.play()
      .then(() => {
        setPlaying(true);
        fadeTo(volumeRef.current);
      })
      .catch(() => {
        startedRef.current = false;
        setPlaying(false);
      });
  };

  const stop = () => {
    const audio = audioRef.current;
    if (!audio) return;
    fadeTo(0, () => {
      audio.pause();
      startedRef.current = false;
      setPlaying(false);
    });
  };

  useEffect(() => {
    if (localStorage.getItem(PREF_KEY) === 'off') return undefined;
    const onFirstGesture = () => start();
    window.addEventListener('pointerdown', onFirstGesture, { once: true });
    window.addEventListener('keydown', onFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => () => clearInterval(fadeRef.current), []);

  const toggle = (event) => {
    event.stopPropagation();
    if (playing) {
      localStorage.setItem(PREF_KEY, 'off');
      stop();
    } else {
      localStorage.setItem(PREF_KEY, 'on');
      start();
    }
  };

  const changeVolume = (event) => {
    const next = parseFloat(event.target.value);
    setVolume(next);
    localStorage.setItem(VOLUME_KEY, String(next));
    const audio = audioRef.current;
    if (audio && playing) audio.volume = next;
  };

  return (
    <div className="bg-music">
      <audio ref={audioRef} src="/audio/funked-up-vintage-soul-jazz.mp3" loop preload="none" />
      <button
        type="button"
        className="bg-music-btn"
        onClick={toggle}
        onPointerDown={(event) => event.stopPropagation()}
        aria-label={playing ? 'Couper la musique de fond' : 'Lancer la musique de fond'}
        aria-pressed={playing}
        title={playing ? 'Couper la musique' : 'Lancer la musique'}
      >
        <span aria-hidden="true" className={playing ? 'bg-music-note is-playing' : 'bg-music-note'}>♪</span>
      </button>
      <input
        type="range"
        className="bg-music-volume"
        min="0"
        max="1"
        step="0.05"
        value={volume}
        onChange={changeVolume}
        onPointerDown={(event) => event.stopPropagation()}
        aria-label="Volume de la musique de fond"
      />
    </div>
  );
};

export default BackgroundMusic;
