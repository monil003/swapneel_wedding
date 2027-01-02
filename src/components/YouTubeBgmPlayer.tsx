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
  getPlayerState?: () => number;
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

    // Fallback poll in case <script src="...iframe_api"> already finished right before our callback attached
    const poll = window.setInterval(() => {
      if (window.YT && window.YT.Player) {
        window.clearInterval(poll);
        resolve(window.YT);
      }
    }, 80);

    window.setTimeout(() => {
      window.clearInterval(poll);
    }, 10000);

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        window.clearInterval(poll);
        reject(new Error('Failed to load YouTube IFrame API'));
      };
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
    const isPlayingRef = useRef(false);
    const failedRef = useRef(false);
    const pendingPlayRef = useRef(false);
    const wantsPlayRef = useRef(false);
    const loopIntervalRef = useRef<number | null>(null);
    const lastSeekAtRef = useRef<number>(0);

    const enforceRange = (player: YTPlayer) => {
      const now = Date.now();
      const t = player.getCurrentTime?.() ?? 0;

      // Keep strictly within [startSeconds, endSeconds] without muting (which breaks iOS audio unlock)
      if (t < startSeconds - 0.6) {
        if (now - lastSeekAtRef.current > 450) {
          lastSeekAtRef.current = now;
          player.seekTo(startSeconds, true);
        }
        return;
      }

      if (t >= endSeconds) {
        if (now - lastSeekAtRef.current > 450) {
          lastSeekAtRef.current = now;
          player.seekTo(startSeconds, true);
          player.playVideo();
        }
      }
    };

    const startSegmentPlayback = (player: YTPlayer) => {
      try {
        // Call unMute + setVolume + seekTo + playVideo SYNCHRONOUSLY inside user gesture
        player.unMute();
        player.setVolume(75);
        const current = player.getCurrentTime?.() ?? 0;
        const inWindow = current >= startSeconds - 0.6 && current < endSeconds - 0.5;
        if (!inWindow) {
          lastSeekAtRef.current = Date.now();
          player.seekTo(startSeconds, true);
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
        isPlayingRef.current = false;
        if (isReadyRef.current && playerRef.current) {
          try {
            playerRef.current.pauseVideo();
          } catch {
            // Ignore pause errors
          }
        }
      },
    }));

    // Safety net: if user tapped "Unfold" before YouTube finished initializing so the browser blocked
    // the async onReady playVideo(), unlock playback synchronously on their very next touch/click!
    useEffect(() => {
      const unlockOnNextGesture = () => {
        if (!wantsPlayRef.current || isPlayingRef.current || failedRef.current) return;
        if (isReadyRef.current && playerRef.current) {
          startSegmentPlayback(playerRef.current);
        }
      };

      window.addEventListener('pointerdown', unlockOnNextGesture, { passive: true });
      window.addEventListener('touchstart', unlockOnNextGesture, { passive: true });
      return () => {
        window.removeEventListener('pointerdown', unlockOnNextGesture);
        window.removeEventListener('touchstart', unlockOnNextGesture);
      };
    }, [startSeconds, endSeconds]);

    useEffect(() => {
      let cancelled = false;

      loadYouTubeIframeAPI()
        .then((YT) => {
          if (cancelled || !containerRef.current) return;

          const playerHost = document.createElement('div');
          containerRef.current.innerHTML = '';
          containerRef.current.appendChild(playerHost);

          playerRef.current = new YT.Player(playerHost, {
            width: 240,
            height: 135,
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
                if (pendingPlayRef.current || wantsPlayRef.current) {
                  pendingPlayRef.current = false;
                  startSegmentPlayback(target);
                }
              },
              onStateChange: ({ data, target }) => {
                if (cancelled) return;
                if (data === YT.PlayerState.PLAYING) {
                  isPlayingRef.current = true;
                  onPlayStateChange(true);
                  target.unMute();
                  target.setVolume(75);
                  enforceRange(target);

                  if (loopIntervalRef.current !== null) {
                    window.clearInterval(loopIntervalRef.current);
                  }
                  loopIntervalRef.current = window.setInterval(() => {
                    if (!wantsPlayRef.current) return;
                    enforceRange(target);
                  }, 180);
                } else if (data === YT.PlayerState.ENDED) {
                  if (wantsPlayRef.current) {
                    lastSeekAtRef.current = Date.now();
                    target.seekTo(startSeconds, true);
                    target.playVideo();
                  } else {
                    isPlayingRef.current = false;
                    onPlayStateChange(false);
                  }
                } else if (data === YT.PlayerState.PAUSED) {
                  isPlayingRef.current = false;
                  onPlayStateChange(false);
                }
              },
              onError: () => {
                if (cancelled) return;
                failedRef.current = true;
                isReadyRef.current = false;
                isPlayingRef.current = false;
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
        isPlayingRef.current = false;
      };
    }, [videoId, startSeconds, endSeconds]);

    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          bottom: 0,
          width: '240px',
          height: '135px',
          opacity: 0.01,
          pointerEvents: 'none',
          zIndex: -1,
          overflow: 'hidden',
        }}
      />
    );
  }
);

YouTubeBgmPlayer.displayName = 'YouTubeBgmPlayer';
