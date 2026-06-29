"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HERO_VIDEO_SRC = "/assets/hero.mp4";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onReady = () => {
      setReady(true);
      void video.play().catch(() => {
        // Autoplay can be blocked until user interaction.
      });
    };

    video.addEventListener("canplay", onReady, { once: true });

    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      onReady();
    }

    return () => {
      video.removeEventListener("canplay", onReady);
    };
  }, []);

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
      className="relative h-dvh w-[40%] shrink-0 overflow-hidden bg-background landing-fade-in max-lg:h-[34vh] max-lg:w-full"
      aria-label="Featured video"
    >
      <video
        ref={videoRef}
        src={HERO_VIDEO_SRC}
        className={cn(
          "absolute inset-0 size-full object-cover object-center transition-opacity duration-500 ease-out",
          ready ? "opacity-100" : "opacity-0"
        )}
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
      />

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-background transition-opacity duration-500 ease-out",
          "bg-[radial-gradient(ellipse_at_50%_30%,var(--accent)_0%,transparent_72%)]",
          ready ? "opacity-0" : "opacity-100"
        )}
      />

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
