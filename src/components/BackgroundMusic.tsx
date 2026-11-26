import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { WEDDING } from "@/config/wedding";
import { cn } from "@/utils/cn";
import { loadYouTubeApi, parseYouTubeId, YT_STATE, type YTPlayer } from "@/utils/youtube";
import { MusicIcon, SpeakerOffIcon } from "./icons";

type Status = "loading" | "playing" | "blocked" | "off" | "error";

/**
 * Background wedding song — audio from a YouTube video, played by ONE hidden player.
 *
 * • The player is created once for the whole visit, so the song never restarts
 *   while scrolling or navigating between sections.
 * • It tries to autoplay as soon as the site opens. Browsers that block sound
 *   until the visitor interacts will start it on the first tap / click / key
 *   press — e.g. the "Open Invitation" button.
 * • The only visible control is a small OFF button (or a tiny "Tap for music"
 *   pill if the browser still refuses to start the sound).
 */
export function BackgroundMusic({ entered }: { entered: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const userOffRef = useRef(false);
  const hiddenPauseRef = useRef(false);
  const statusRef = useRef<Status>("loading");
  const checkTimer = useRef<number | undefined>(undefined);
  const [status, setStatusState] = useState<Status>("loading");
  const videoId = useMemo(() => parseYouTubeId(WEDDING.music.youtubeUrl), []);

  const setStatus = useCallback((next: Status) => {
    statusRef.current = next;
    setStatusState(next);
  }, []);

  /** Ask the player to play with sound; if nothing starts shortly, show "Tap for music". */
  const tryPlay = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current || userOffRef.current) return;

    if (player.getPlayerState() === YT_STATE.PLAYING) {
      if (player.isMuted()) player.unMute();
      setStatus("playing");
      return;
    }

    player.unMute();
    player.setVolume(WEDDING.music.volume);
    player.playVideo(); // resumes from the current position — never restarts the song

    window.clearTimeout(checkTimer.current);
    checkTimer.current = window.setTimeout(() => {
      const p = playerRef.current;
      if (!p || userOffRef.current) return;
      const state = p.getPlayerState();
      if (state !== YT_STATE.PLAYING && state !== YT_STATE.BUFFERING) setStatus("blocked");
    }, 2500);
  }, [setStatus]);

  /* Create the single hidden player as soon as the website opens. */
  useEffect(() => {
    const host = hostRef.current;
    if (!videoId || !host) {
      setStatus("error");
      return;
    }

    let cancelled = false;
    const mount = document.createElement("div");
    host.appendChild(mount);

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;
        const origin = /^https?:$/.test(window.location.protocol) ? window.location.origin : undefined;
        playerRef.current = new YT.Player(mount, {
          width: 200,
          height: 200,
          videoId,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            playlist: videoId, // required by YouTube for `loop` to work
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            ...(origin ? { origin } : {}),
          },
          events: {
            onReady: (event) => {
              readyRef.current = true;
              event.target.setVolume(WEDDING.music.volume);
              tryPlay(); // autoplay attempt on entry
            },
            onStateChange: (event) => {
              if (event.data === YT_STATE.PLAYING) {
                if (userOffRef.current) {
                  event.target.pauseVideo();
                  return;
                }
                window.clearTimeout(checkTimer.current);
                setStatus("playing");
              } else if (event.data === YT_STATE.ENDED) {
                // Loop fallback (in case native looping is unavailable)
                event.target.seekTo(0, true);
                event.target.playVideo();
              } else if (
                event.data === YT_STATE.PAUSED &&
                !userOffRef.current &&
                !hiddenPauseRef.current &&
                statusRef.current === "playing"
              ) {
                setStatus("blocked"); // paused by the system — offer a one-tap resume
              }
            },
            onAutoplayBlocked: () => {
              if (!userOffRef.current && statusRef.current !== "playing") setStatus("blocked");
            },
            onError: () => setStatus("error"),
          },
        });
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
      window.clearTimeout(checkTimer.current);
      playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
      mount.remove();
    };
  }, [videoId, tryPlay, setStatus]);

  /* Browsers that block autoplay: start on the visitor's first interaction. */
  useEffect(() => {
    const onInteraction = (event: Event) => {
      const target = event.target;
      if (target instanceof Element && target.closest("[data-music-control]")) return;
      if (userOffRef.current || statusRef.current === "playing" || statusRef.current === "error") return;
      tryPlay();
    };
    const types = ["pointerdown", "touchend", "keydown"] as const;
    types.forEach((type) => document.addEventListener(type, onInteraction, true));
    return () => types.forEach((type) => document.removeEventListener(type, onInteraction, true));
  }, [tryPlay]);

  /* Pause politely while the tab / app is in the background, resume on return. */
  useEffect(() => {
    const onVisibility = () => {
      const player = playerRef.current;
      if (!player || !readyRef.current) return;
      if (document.hidden) {
        if (statusRef.current === "playing") {
          hiddenPauseRef.current = true;
          player.pauseVideo();
        }
      } else if (hiddenPauseRef.current) {
        hiddenPauseRef.current = false;
        if (!userOffRef.current) tryPlay();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [tryPlay]);

  const turnOff = () => {
    userOffRef.current = true;
    window.clearTimeout(checkTimer.current);
    const player = playerRef.current;
    if (player && readyRef.current) {
      player.mute(); // silence instantly…
      player.pauseVideo(); // …and stop playback
    }
    setStatus("off");
  };

  const turnOn = () => {
    userOffRef.current = false;
    hiddenPauseRef.current = false;
    tryPlay();
  };

  const showControl = status === "playing" || (entered && (status === "blocked" || status === "off"));

  return (
    <>
      {/* Hidden YouTube player (audio only — no video interface is ever shown) */}
      <div ref={hostRef} className="yt-music-host" aria-hidden="true" />

      <div
        data-music-status={status}
        className={cn(
          "fixed bottom-5 right-4 transition-all duration-700 sm:bottom-7 sm:right-7",
          entered ? "z-[55]" : "z-[120]",
          showControl ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        {status === "playing" ? (
          <button
            type="button"
            data-music-control
            onClick={turnOff}
            className="music-pill"
            aria-label="Turn background music off"
            title="Turn music off"
          >
            <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="eq-bar h-full" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </span>
            <span className="font-display text-[10px] font-semibold tracking-[0.32em]">OFF</span>
          </button>
        ) : status === "blocked" ? (
          <button
            type="button"
            data-music-control
            onClick={turnOn}
            className="music-pill pulse-ring"
            aria-label="Play background music"
            title="Play music"
          >
            <MusicIcon className="size-3.5" />
            <span className="font-display text-[10px] font-semibold tracking-[0.22em]">TAP FOR MUSIC</span>
          </button>
        ) : (
          <button
            type="button"
            data-music-control
            onClick={turnOn}
            className="music-pill music-pill--icon"
            aria-label="Music is off — turn background music on"
            title="Music off — tap to turn on"
          >
            <SpeakerOffIcon className="size-4" />
          </button>
        )}
      </div>
    </>
  );
}
