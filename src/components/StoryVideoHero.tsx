import { BrandIcon } from './BrandIcon';
import { useLocale } from '../i18n';
import { useCallback, useEffect, useRef, useState } from 'react';

export type StoryMotion = 'auto' | 'off';

export function StoryVideoHero({ motion = 'auto' }: { motion?: StoryMotion }) {
  const { t } = useLocale();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const play = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    // Load only when motion is allowed or the visitor chooses Play.
    if (!video.getAttribute('src')) video.src = '/videos/about-kitchen-loop.mp4';
    video.play()?.catch(() => setPlaying(false));
  }, []);

  useEffect(() => {
    if (!window.matchMedia) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const video = videoRef.current;
    const sync = () => {
      if (motion === 'off' || preference.matches) video?.pause();
      else play();
    };
    sync();
    preference.addEventListener('change', sync);
    return () => {
      preference.removeEventListener('change', sync);
      video?.pause();
    };
  }, [motion, play]);

  return (
    <section className="story-video-hero" aria-labelledby="story-title">
      <div className="story-video-stage" aria-hidden="true">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster="/images/about-kitchen-poster.webp"
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => {
            setFailed(true);
            setPlaying(false);
          }}
        />
      </div>
      <div className="story-video-copy">
        <p className="eyebrow">{t('OUR STORY · ROLLIN’ ASIA')}</p>
        <h1 id="story-title">
          {t('Bringing people ')}
          <br />
          <em>{t('together.')}</em>
        </h1>
        <p className="story-video-deck">{t('One bowl at a time.')}</p>
      </div>
      <div className="story-video-footer">
        <a href="#our-family">
          {t('Meet Joy, Marcus & Leo ')}
          <span aria-hidden="true">
            <BrandIcon name="arrow-down" className="ui-icon" />
          </span>
        </a>
        {!failed && (
          <button
            type="button"
            className="story-video-toggle"
            aria-pressed={playing}
            aria-label={t(playing ? 'Pause background video' : 'Play background video')}
            onClick={() => {
              if (playing) videoRef.current?.pause();
              else play();
            }}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              {playing ? <path d="M5 4h3v12H5zm7 0h3v12h-3z" /> : <path d="m6 3 11 7-11 7z" />}
            </svg>
            {t(playing ? 'Pause video' : 'Play video')}
          </button>
        )}
      </div>
    </section>
  );
}
