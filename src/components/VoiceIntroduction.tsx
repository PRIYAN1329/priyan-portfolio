import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Loader2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

export type IntroStatus =
  | 'idle'
  | 'loading'
  | 'playing'
  | 'paused'
  | 'ended'
  | 'blocked'
  | 'unavailable'
  | 'error';

type AssetAvailability = 'unknown' | 'available' | 'missing';

interface VoiceIntroductionProps {
  /** Becomes true only once GlitchLoader finishes and the homepage is revealed. */
  active: boolean;
}

export const SESSION_STORAGE_KEY = 'priyan_voice_intro_attempted_v3';
export const AUDIO_SRC = '/audio/priyan-introduction.mp3';

// Module-level guard prevents double autoplay triggers under React StrictMode or remounts
let hasAttemptedAutoplayInMemory = false;

export function resetVoiceIntroSessionGuardForTesting(): void {
  hasAttemptedAutoplayInMemory = false;
  try {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function readSessionAttemptedFlag(): boolean {
  if (hasAttemptedAutoplayInMemory) return true;
  try {
    return window.sessionStorage.getItem(SESSION_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markSessionAttemptedFlag(): void {
  hasAttemptedAutoplayInMemory = true;
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, '1');
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function logDevDiagnostic(message: string): void {
  if (import.meta.env?.DEV) {
    console.warn(`[VoiceIntroduction] ${message}`);
  }
}

export const VoiceIntroduction: React.FC<VoiceIntroductionProps> = ({ active }) => {
  const [status, setStatus] = useState<IntroStatus>('idle');
  const [muted, setMuted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const assetAvailabilityRef = useRef<AssetAvailability>('unknown');
  const assetCheckPromiseRef = useRef<Promise<AssetAvailability> | null>(null);
  const mountedRef = useRef(true);
  const activeRef = useRef(active);
  const mutedRef = useRef(muted);
  const isResettingRef = useRef(false);
  const isDisposingRef = useRef(false);
  const playAttemptIdRef = useRef(0);

  activeRef.current = active;
  mutedRef.current = muted;

  const detachAndDisposeAudio = useCallback(() => {
    isDisposingRef.current = true;
    playAttemptIdRef.current += 1;
    const audio = audioRef.current;
    if (!audio) {
      isDisposingRef.current = false;
      return;
    }

    audio.onloadstart = null;
    audio.onloadedmetadata = null;
    audio.oncanplay = null;
    audio.onplay = null;
    audio.onplaying = null;
    audio.onpause = null;
    audio.onended = null;
    audio.onerror = null;

    try {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    } catch {
      // Ignore cleanup errors during teardown
    }
    audioRef.current = null;
    isDisposingRef.current = false;
  }, []);

  const getOrCreateAudio = useCallback((): HTMLAudioElement => {
    if (audioRef.current) {
      return audioRef.current;
    }

    const audio = new Audio(AUDIO_SRC);
    audio.preload = 'auto';
    audio.volume = 0.85;
    audio.muted = mutedRef.current;

    audio.onloadstart = () => {
      if (!mountedRef.current || isDisposingRef.current) return;
    };

    audio.onloadedmetadata = () => {
      if (!mountedRef.current || isDisposingRef.current) return;
      if (audio.duration === 0 || Number.isNaN(audio.duration)) {
        assetAvailabilityRef.current = 'missing';
        setStatus('unavailable');
        logDevDiagnostic(`Audio asset "${AUDIO_SRC}" reported an invalid duration.`);
      } else {
        assetAvailabilityRef.current = 'available';
      }
    };

    audio.oncanplay = () => {
      if (!mountedRef.current || isDisposingRef.current) return;
      assetAvailabilityRef.current = 'available';
    };

    audio.onplay = () => {
      if (!mountedRef.current || isResettingRef.current || isDisposingRef.current) return;
      // Do not display waveform yet; wait for 'playing' event or play() resolution
      setStatus((prev) => (prev === 'playing' ? 'playing' : 'loading'));
    };

    audio.onplaying = () => {
      if (!mountedRef.current || isDisposingRef.current) return;
      assetAvailabilityRef.current = 'available';
      setStatus('playing');
    };

    audio.onpause = () => {
      if (!mountedRef.current || isResettingRef.current || isDisposingRef.current) return;
      if (!audio.ended) {
        setStatus((prev) =>
          prev === 'blocked' || prev === 'unavailable' || prev === 'error' ? prev : 'paused',
        );
      }
    };

    audio.onended = () => {
      if (!mountedRef.current || isDisposingRef.current) return;
      setStatus('ended');
    };

    audio.onerror = () => {
      if (!mountedRef.current || isDisposingRef.current) return;
      playAttemptIdRef.current += 1;
      const mediaError = audio.error;
      const isMissingOrUnsupported =
        !mediaError || mediaError.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED;

      if (isMissingOrUnsupported) {
        assetAvailabilityRef.current = 'missing';
        setStatus('unavailable');
        logDevDiagnostic(
          `Failed to load "${AUDIO_SRC}" (MEDIA_ERR_SRC_NOT_SUPPORTED). Ensure a valid MP3 exists at public/audio/priyan-introduction.mp3.`,
        );
      } else {
        setStatus('error');
        logDevDiagnostic(`Audio playback failed with media error code ${mediaError.code}.`);
      }
    };

    audioRef.current = audio;
    return audio;
  }, []);

  const verifyAssetAvailability = useCallback((): Promise<AssetAvailability> => {
    if (assetAvailabilityRef.current !== 'unknown') {
      return Promise.resolve(assetAvailabilityRef.current);
    }
    if (assetCheckPromiseRef.current) {
      return assetCheckPromiseRef.current;
    }

    const promise = (async (): Promise<AssetAvailability> => {
      try {
        let res = await fetch(AUDIO_SRC, { method: 'HEAD' });
        if (res.status === 405) {
          res = await fetch(AUDIO_SRC, { method: 'GET', headers: { Range: 'bytes=0-1' } });
        }
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        const contentLengthHeader = res.headers.get('content-length');
        const contentLength = contentLengthHeader !== null ? Number(contentLengthHeader) : null;

        const isHtmlFallback = contentType.includes('text/html');
        const isEmpty = contentLength !== null && Number.isFinite(contentLength) && contentLength <= 0;
        const available = res.ok && !isHtmlFallback && !isEmpty;

        assetAvailabilityRef.current = available ? 'available' : 'missing';
        if (available) {
          // Pre-warm metadata and audio buffer while GlitchLoader runs (strictly paused)
          getOrCreateAudio();
        } else {
          logDevDiagnostic(
            `Audio asset "${AUDIO_SRC}" is missing or invalid (status ${res.status}). Provide the MP3 file at public/audio/priyan-introduction.mp3.`,
          );
        }
        return assetAvailabilityRef.current;
      } catch {
        assetAvailabilityRef.current = 'missing';
        logDevDiagnostic(
          `Unable to reach "${AUDIO_SRC}". Verify the asset exists at public/audio/priyan-introduction.mp3.`,
        );
        return 'missing';
      } finally {
        assetCheckPromiseRef.current = null;
      }
    })();

    assetCheckPromiseRef.current = promise;
    return promise;
  }, [getOrCreateAudio]);

  const invokeAudioPlay = useCallback(
    async ({ fromAutoplay, resetTime }: { fromAutoplay: boolean; resetTime: boolean }) => {
      if (assetAvailabilityRef.current === 'missing') {
        setStatus('unavailable');
        return;
      }

      const attemptId = ++playAttemptIdRef.current;
      const audio = getOrCreateAudio();
      audio.muted = mutedRef.current;
      audio.volume = 0.85;

      if (resetTime) {
        isResettingRef.current = true;
        try {
          if (!audio.paused) {
            audio.pause();
          }
          if (audio.currentTime !== 0) {
            audio.currentTime = 0;
          }
        } catch {
          // Ignore seek errors before metadata is loaded
        } finally {
          isResettingRef.current = false;
        }
      }

      if (audio.readyState < 3) {
        setStatus('loading');
      }

      let playPromise: Promise<void> | undefined;
      try {
        playPromise = audio.play();
      } catch (err) {
        handlePlayRejection(err, attemptId, fromAutoplay, audio);
        return;
      }

      if (!playPromise) {
        if (mountedRef.current && playAttemptIdRef.current === attemptId && !audio.paused && !audio.ended) {
          setStatus('playing');
        }
        return;
      }

      try {
        await playPromise;
        if (!mountedRef.current || playAttemptIdRef.current !== attemptId) return;
        if (audio.ended) {
          setStatus('ended');
        } else if (!audio.paused) {
          assetAvailabilityRef.current = 'available';
          setStatus('playing');
        }
      } catch (err) {
        handlePlayRejection(err, attemptId, fromAutoplay, audio);
      }
    },
    [getOrCreateAudio],
  );

  function handlePlayRejection(
    err: unknown,
    attemptId: number,
    fromAutoplay: boolean,
    audio: HTMLAudioElement,
  ) {
    if (!mountedRef.current || playAttemptIdRef.current !== attemptId) return;

    const errorName =
      err && typeof err === 'object' && 'name' in err ? String((err as { name?: unknown }).name) : '';

    if (errorName === 'AbortError') {
      // Only recover out of transient 'loading' if aborted unexpectedly before another state took over
      setStatus((prev) => (prev === 'loading' ? (fromAutoplay ? 'blocked' : 'idle') : prev));
      return;
    }

    if (errorName === 'NotAllowedError') {
      try {
        audio.pause();
      } catch {
        // Ignore
      }
      setStatus('blocked');
      return;
    }

    if (
      errorName === 'NotSupportedError' ||
      audio.error?.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED
    ) {
      assetAvailabilityRef.current = 'missing';
      setStatus('unavailable');
      logDevDiagnostic(
        `Audio asset "${AUDIO_SRC}" is unavailable or unsupported. Verify public/audio/priyan-introduction.mp3.`,
      );
      return;
    }

    if (fromAutoplay) {
      void verifyAssetAvailability().then((availability) => {
        if (!mountedRef.current) return;
        setStatus(availability === 'missing' ? 'unavailable' : 'blocked');
      });
      return;
    }

    setStatus('error');
    logDevDiagnostic(`Manual playback rejected (${errorName || 'unknown error'}).`);
  }

  // Initial mount: set portal target, motion preference, pre-check MP3 asset, and register unload/unmount cleanup
  useEffect(() => {
    mountedRef.current = true;
    setPortalTarget(document.body);

    void verifyAssetAvailability().then((availability) => {
      if (mountedRef.current && availability === 'missing') {
        setStatus('unavailable');
      }
    });

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let removeMotionListener: (() => void) | undefined;
    if (motionQuery) {
      setPrefersReducedMotion(motionQuery.matches);
      const onMotionChange = (event: MediaQueryListEvent) => {
        if (mountedRef.current) setPrefersReducedMotion(event.matches);
      };
      motionQuery.addEventListener('change', onMotionChange);
      removeMotionListener = () => motionQuery.removeEventListener('change', onMotionChange);
    }

    const handlePageHide = () => detachAndDisposeAudio();
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);

    return () => {
      mountedRef.current = false;
      removeMotionListener?.();
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
      detachAndDisposeAudio();
    };
  }, [detachAndDisposeAudio, verifyAssetAvailability]);

  // Homepage-only autoplay once per session as soon as GlitchLoader finishes (active flips false -> true).
  // Uses a 0ms timer canceled on StrictMode cleanup so React StrictMode double-mounts never skip or duplicate the first real attempt.
  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    const timerId = window.setTimeout(() => {
      if (cancelled || !mountedRef.current || !activeRef.current) return;
      if (readSessionAttemptedFlag()) return;

      void (async () => {
        const availability = await verifyAssetAvailability();
        if (cancelled || !mountedRef.current || !activeRef.current) return;

        if (availability === 'missing') {
          setStatus('unavailable');
          return;
        }

        if (readSessionAttemptedFlag()) return;
        markSessionAttemptedFlag();
        await invokeAudioPlay({ fromAutoplay: true, resetTime: true });
      })();
    }, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [active, invokeAudioPlay, verifyAssetAvailability]);

  const handleListenOrReplay = () => {
    markSessionAttemptedFlag();
    // Call audio.play() directly inside user click stack before any await
    void invokeAudioPlay({ fromAutoplay: false, resetTime: true });
  };

  const handlePause = () => {
    playAttemptIdRef.current += 1;
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setStatus('paused');
  };

  const handleResume = () => {
    // Continue from current playback position inside user click handler
    void invokeAudioPlay({ fromAutoplay: false, resetTime: false });
  };

  const handleRetryAfterError = () => {
    assetAvailabilityRef.current = 'unknown';
    void (async () => {
      const availability = await verifyAssetAvailability();
      if (!mountedRef.current) return;
      if (availability === 'missing') {
        setStatus('unavailable');
        return;
      }
      await invokeAudioPlay({ fromAutoplay: false, resetTime: true });
    })();
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  // Never render during GlitchLoader countdown
  if (!active || !portalTarget) return null;

  const isLoading = status === 'loading';
  const isPlaying = status === 'playing';
  const isPaused = status === 'paused';
  const isEnded = status === 'ended';
  const isBlocked = status === 'blocked';
  const isUnavailable = status === 'unavailable';
  const isError = status === 'error';

  const pillContent = (
    <div
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[94] max-w-[calc(100vw-5.75rem)] sm:max-w-xs"
      aria-live="polite"
    >
      <div
        role="region"
        aria-label="Portfolio voice introduction"
        className={`glass inline-flex items-center gap-2 rounded-full border px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs text-white/90 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 ${
          isPlaying
            ? 'border-[#ef233c]/35 bg-[#0d0b10]/90'
            : 'border-white/15 bg-[#09090d]/85 hover:border-white/25'
        }`}
      >
        {(isPlaying || isPaused) && (
          <div className="flex items-end gap-[2.5px] h-3.5 px-0.5" aria-hidden="true">
            {[0.45, 0.85, 0.6, 0.95].map((heightRatio, index) => (
              <span
                key={index}
                className={`w-[2px] rounded-full transition-all duration-300 ${
                  isPlaying ? 'bg-[#ef233c]' : 'bg-white/40'
                }`}
                style={{
                  height: `${Math.round(heightRatio * 12)}px`,
                  animation:
                    isPlaying && !prefersReducedMotion
                      ? `voiceWave 0.9s ease-in-out ${index * 0.14}s infinite alternate`
                      : 'none',
                  opacity: isPlaying ? 0.95 : 0.6,
                }}
              />
            ))}
          </div>
        )}

        {isPlaying && (
          <>
            <span className="text-[11px] font-medium tracking-wide text-white/75 select-none">
              Speaking
            </span>
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ef233c]/70 cursor-pointer"
              aria-label="Pause voice introduction"
            >
              <Pause className="w-3 h-3 text-[#ef233c]" />
              <span>Pause</span>
            </button>
          </>
        )}

        {isPaused && (
          <>
            <span className="text-[11px] font-medium tracking-wide text-white/65 select-none">
              Paused
            </span>
            <button
              type="button"
              onClick={handleResume}
              className="inline-flex items-center gap-1 rounded-full bg-[#ef233c]/20 hover:bg-[#ef233c]/30 border border-[#ef233c]/35 px-2.5 py-1 text-[11px] font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ef233c]/70 cursor-pointer"
              aria-label="Resume voice introduction"
            >
              <Play className="w-3 h-3 fill-current text-[#ef233c]" />
              <span>Resume</span>
            </button>
            <button
              type="button"
              onClick={handleListenOrReplay}
              className="inline-flex items-center justify-center rounded-full p-1 text-white/60 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ef233c]/70 cursor-pointer"
              aria-label="Replay voice introduction"
              title="Replay"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </>
        )}

        {isEnded && (
          <button
            type="button"
            onClick={handleListenOrReplay}
            className="inline-flex items-center gap-1.5 px-0.5 py-0.5 text-[11px] font-medium text-white/85 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ef233c]/70 cursor-pointer"
            aria-label="Replay voice introduction"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#ef233c]" />
            <span>Replay</span>
          </button>
        )}

        {isLoading && (
          <div className="inline-flex items-center gap-1.5 px-0.5 py-0.5 text-[11px] font-medium text-white/75 select-none">
            <Loader2 className="w-3.5 h-3.5 text-[#ef233c] animate-spin" />
            <span>Loading audio</span>
          </div>
        )}

        {isUnavailable && (
          <div
            className="inline-flex items-center gap-1.5 px-0.5 py-0.5 text-[11px] font-medium text-white/55 select-none"
            title="Voice introduction audio file is unavailable"
          >
            <VolumeX className="w-3.5 h-3.5 text-white/45 shrink-0" />
            <span className="truncate">
              <span className="sm:hidden">No audio</span>
              <span className="hidden sm:inline">Audio unavailable</span>
            </span>
          </div>
        )}

        {isError && (
          <button
            type="button"
            onClick={handleRetryAfterError}
            className="inline-flex items-center gap-1.5 px-0.5 py-0.5 text-[11px] font-medium text-white/80 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ef233c]/70 cursor-pointer"
            aria-label="Retry loading portfolio voice introduction"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#ef233c] shrink-0" />
            <span>Retry audio</span>
          </button>
        )}

        {(status === 'idle' || isBlocked) && (
          <button
            type="button"
            onClick={handleListenOrReplay}
            className="inline-flex items-center gap-1.5 px-0.5 py-0.5 text-[11px] font-medium text-white/85 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ef233c]/70 cursor-pointer"
            aria-label="Listen to Priyan's voice introduction"
          >
            {isBlocked ? (
              <Volume2 className="w-3.5 h-3.5 text-[#ef233c] shrink-0" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current text-[#ef233c] shrink-0" />
            )}
            <span className="truncate">
              {isBlocked ? (
                <>
                  <span className="sm:hidden">Listen to intro</span>
                  <span className="hidden sm:inline">Listen to introduction</span>
                </>
              ) : (
                'Listen'
              )}
            </span>
          </button>
        )}

        {(isPlaying || isPaused) && (
          <button
            type="button"
            onClick={handleToggleMute}
            className="inline-flex items-center justify-center rounded-full p-1 text-white/60 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ef233c]/70 cursor-pointer"
            aria-label={muted ? 'Unmute introduction audio' : 'Mute introduction audio'}
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
          </button>
        )}
      </div>

      <style>{`
        @keyframes voiceWave {
          0% { transform: scaleY(0.45); opacity: 0.55; }
          100% { transform: scaleY(1.1); opacity: 1; }
        }
      `}</style>
    </div>
  );

  return createPortal(pillContent, portalTarget);
};
