import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface YouTubeBgmHandle {
  play: () => boolean;
  pause: () => void;
}

interface YouTubeBgmPlayerProps {
  videoId: string;
  startSeconds: number;
  endSeconds: number;
  onPlayStateChange: (playing: boolean) => void;
  onUnavailable: () => void;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      width?: string | number;
      height?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeAPI(): Promise<YTNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT && window.YT.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      if (window.YT && window.YT.Player) {
        resolve(window.YT);
      } else {
        reject(new Error('YouTube API failed to initialize'));
      }
    };

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => reject(new Error('Failed to load YouTube IFrame API'));
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export const YouTubeBgmPlayer = forwardRef<YouTubeBgmHandle, YouTubeBgmPlayerProps>(
  ({ videoId, startSeconds, endSeconds, onPlayStateChange, onUnavailable }, ref) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayer | null>(null);
    const isReadyRef = useRef(false);
    const failedRef = useRef(false);
    const pendingPlayRef = useRef(false);
    const wantsPlayRef = useRef(false);
    const loopIntervalRef = useRef<number | null>(null);
    const lastSeekAtRef = useRef<number>(0);

    const enforceRangeAndVolume = (player: YTPlayer) => {
      const now = Date.now();
      const t = player.getCurrentTime?.() ?? 0;

      // If YouTube started before startSeconds (e.g. at 0:00), keep muted briefly and seek to startSeconds
      if (t < startSeconds - 0.6) {
        player.mute();
        if (now - lastSeekAtRef.current > 450) {
          lastSeekAtRef.current = now;
          player.seekTo(startSeconds, true);
        }
        return;
      }

      // Loop back seamlessly once reaching endSeconds
      if (t >= endSeconds) {
        if (now - lastSeekAtRef.current > 450) {
          lastSeekAtRef.current = now;
          player.seekTo(startSeconds, true);
          player.playVideo();
        }
        return;
      }

      // Inside valid [startSeconds, endSeconds] window: unmute cleanly
      player.unMute();
      player.setVolume(70);
    };

    const startSegmentPlayback = (player: YTPlayer) => {
      try {
        const current = player.getCurrentTime?.() ?? 0;
        const inWindow = current >= startSeconds - 0.6 && current < endSeconds - 0.5;
        if (!inWindow) {
          // Mute briefly while seeking so 0:00 never blips audibly before jumping to startSeconds
          player.mute();
          lastSeekAtRef.current = Date.now();
          player.seekTo(startSeconds, true);
        } else {
          player.unMute();
          player.setVolume(70);
        }
        player.playVideo();
      } catch {
        onUnavailable();
      }
    };

    useImperativeHandle(ref, () => ({
      play: () => {
        if (failedRef.current) return false;
        wantsPlayRef.current = true;
        if (isReadyRef.current && playerRef.current) {
          startSegmentPlayback(playerRef.current);
          return true;
        }
        pendingPlayRef.current = true;
        return true;
      },
      pause: () => {
        wantsPlayRef.current = false;
        pendingPlayRef.current = false;
        if (isReadyRef.current && playerRef.current) {
          try {
            playerRef.current.pauseVideo();
          } catch {
            // Ignore pause errors
          }
        }
      },
    }));

    useEffect(() => {
      let cancelled = false;

      loadYouTubeIframeAPI()
        .then((YT) => {
          if (cancelled || !containerRef.current) return;

          const playerHost = document.createElement('div');
          containerRef.current.innerHTML = '';
          containerRef.current.appendChild(playerHost);

          playerRef.current = new YT.Player(playerHost, {
            width: 1,
            height: 1,
            videoId,
            playerVars: {
              autoplay: 0,
              controls: 0,
              disablekb: 1,
              fs: 0,
              iv_load_policy: 3,
              modestbranding: 1,
              playsinline: 1,
              rel: 0,
              start: startSeconds,
              end: endSeconds,
              origin: window.location.origin,
            },
            events: {
              onReady: ({ target }) => {
                if (cancelled) return;
                isReadyRef.current = true;
                if (pendingPlayRef.current) {
                  pendingPlayRef.current = false;
                  startSegmentPlayback(target);
                }
              },
              onStateChange: ({ data, target }) => {
                if (cancelled) return;
                if (data === YT.PlayerState.PLAYING) {
                  onPlayStateChange(true);
                  enforceRangeAndVolume(target);

                  if (loopIntervalRef.current !== null) {
                    window.clearInterval(loopIntervalRef.current);
                  }
                  loopIntervalRef.current = window.setInterval(() => {
                    if (!wantsPlayRef.current) return;
                    enforceRangeAndVolume(target);
                  }, 180);
                } else if (data === YT.PlayerState.ENDED) {
                  if (wantsPlayRef.current) {
                    lastSeekAtRef.current = Date.now();
                    target.seekTo(startSeconds, true);
                    target.playVideo();
                  } else {
                    onPlayStateChange(false);
                  }
                } else if (data === YT.PlayerState.PAUSED) {
                  onPlayStateChange(false);
                }
              },
              onError: () => {
                if (cancelled) return;
                failedRef.current = true;
                isReadyRef.current = false;
                onUnavailable();
              },
            },
          });
        })
        .catch(() => {
          if (cancelled) return;
          failedRef.current = true;
          onUnavailable();
        });

      return () => {
        cancelled = true;
        if (loopIntervalRef.current !== null) {
          window.clearInterval(loopIntervalRef.current);
          loopIntervalRef.current = null;
        }
        try {
          playerRef.current?.destroy();
        } catch {
          // Ignore cleanup errors
        }
        playerRef.current = null;
        isReadyRef.current = false;
      };
    }, [videoId, startSeconds, endSeconds]);

    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          width: '1px',
          height: '1px',
          opacity: 0.001,
          pointerEvents: 'none',
          zIndex: -1,
          overflow: 'hidden',
        }}
      />
    );
  }
);

YouTubeBgmPlayer.displayName = 'YouTubeBgmPlayer';
