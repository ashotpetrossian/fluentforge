import { useEffect } from 'react';

const AUDIO_EVENT = 'ff:audio-play';

export function announcePlay(id: string): void {
  window.dispatchEvent(new CustomEvent(AUDIO_EVENT, { detail: id }));
}

export function useOnOtherAudio(id: string, cb: () => void): void {
  useEffect(() => {
    const handler = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) cb();
    };
    window.addEventListener(AUDIO_EVENT, handler);
    return () => window.removeEventListener(AUDIO_EVENT, handler);
  }, [id, cb]);
}
