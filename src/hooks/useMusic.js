import { useCallback, useEffect, useRef } from 'react';
import { MUSIC_VOLUME } from '../config';

export function useMusic() {
  const ref = useRef(null);

  const play = useCallback(() => {
    const audio = ref.current;

    if (!audio) return;

    audio.volume = MUSIC_VOLUME;

    audio.play().catch(() => {
      // Autoplay may be blocked until the visitor interacts.
    });
  }, []);

  const toggle = useCallback(() => {
    const audio = ref.current;

    if (!audio) return;

    if (audio.paused) {
      play();
    } else {
      audio.pause();
    }
  }, [play]);

  useEffect(() => {
    const audio = ref.current;

    if (!audio) return;

    const events = ['click', 'touchend', 'keydown'];

    const first = (event) => {
      if (!event.target?.closest?.('#mute')) {
        play();
      }
    };

    const stop = () => {
      events.forEach((event) => {
        window.removeEventListener(event, first);
      });
    };

    events.forEach((event) => {
      window.addEventListener(event, first);
    });

    audio.addEventListener('playing', stop, { once: true });

    // Try playing when the website opens.
    play();

    return () => {
      stop();
      audio.removeEventListener('playing', stop);
    };
  }, [play]);

  return { ref, play, toggle };
}