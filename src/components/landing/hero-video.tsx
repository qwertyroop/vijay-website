"use client";

import { Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HERO_VIDEO_DESKTOP = "/assets/hero.mp4";
const HERO_VIDEO_MOBILE = "/assets/hero-mobile.mp4";
const HERO_POSTER = "/assets/hero-poster.jpg";

export function HeroVideo() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playbackStartedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const [needsInteraction, setNeedsInteraction] = useState(false);

  const attemptPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video || playbackStartedRef.current) return;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;

    try {
      await video.play();
      playbackStartedRef.current = true;
      setReady(true);
      setNeedsInteraction(false);
    } catch {
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        setReady(true);
      }
      setNeedsInteraction(true);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    playbackStartedRef.current = false;
    setReady(false);
    setNeedsInteraction(false);
    setMuted(true);

    const onCanPlay = () => void attemptPlay();
    const onPlaying = () => {
      playbackStartedRef.current = true;
      setReady(true);
      setNeedsInteraction(false);
    };
    const onLoadedData = () => {
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        setReady(true);
      }
    };
    const onError = () => {
      setReady(true);
      setNeedsInteraction(true);
    };

    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("error", onError);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          void attemptPlay();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(container);

    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      void attemptPlay();
    }

    return () => {
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("error", onError);
      observer.disconnect();
    };
  }, [attemptPlay]);

  async function startPlayback() {
    const video = videoRef.current;
    if (!video) return;

    video.muted = muted;

    try {
      await video.play();
      playbackStartedRef.current = true;
      setReady(true);
      setNeedsInteraction(false);
    } catch {
      setNeedsInteraction(true);
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;

    if (video.muted) {
      video.muted = false;
      video.volume = 1;
      setMuted(false);

      void video.play().catch(() => {
        video.muted = true;
        setMuted(true);
      });
      return;
    }

    video.muted = true;
    setMuted(true);
  }

  return (
    <aside
      ref={containerRef}
      className={cn(
        "relative h-dvh w-[40%] shrink-0 overflow-hidden bg-background landing-fade-in",
        "max-lg:h-[34vh] max-lg:w-full max-lg:opacity-100 max-lg:[animation:none]"
      )}
      aria-label="Featured video"
    >
      <video
        ref={videoRef}
        poster={HERO_POSTER}
        className={cn(
          "absolute inset-0 size-full object-cover object-center transition-opacity duration-500 ease-out",
          ready ? "opacity-100" : "opacity-0 max-lg:opacity-100"
        )}
        autoPlay
        loop
        playsInline
        muted={muted}
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
      >
        <source
          src={HERO_VIDEO_MOBILE}
          type="video/mp4"
          media="(max-width: 1024px)"
        />
        <source src={HERO_VIDEO_DESKTOP} type="video/mp4" />
      </video>

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-background transition-opacity duration-500 ease-out",
          "bg-[radial-gradient(ellipse_at_50%_30%,var(--accent)_0%,transparent_72%)]",
          ready ? "opacity-0" : "opacity-100 max-lg:opacity-0"
        )}
      />

      {needsInteraction ? (
        <button
          type="button"
          onClick={() => void startPlayback()}
          aria-label="Play video"
          className="landing-control absolute inset-0 z-10 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/35"
        >
          <span className="flex size-14 items-center justify-center rounded-full border border-white/15 bg-black/60 backdrop-blur-sm">
            <Play className="size-6 fill-white text-white" />
          </span>
        </button>
      ) : null}

      <Button
        type="button"
        variant="secondary"
        size="icon-lg"
        onClick={toggleMute}
        aria-label={muted ? "Unmute video" : "Mute video"}
        aria-pressed={!muted}
        className="landing-control absolute right-4 bottom-4 z-10 size-11 rounded-full border border-white/10 bg-black/55 backdrop-blur-sm hover:bg-black/75"
      >
        {muted ? <VolumeX /> : <Volume2 />}
      </Button>
    </aside>
  );
}
