"use client";

import { useEffect, useRef, useState } from "react";

import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";

const VIDEOS = [
  { src: "/videos/alex-thryve.mp4", label: "Alex Thryve" },
  { src: "/videos/ambitio.mp4", label: "Ambitio" },
  { src: "/videos/attention-thryve.mp4", label: "Attention Thryve" },
  { src: "/videos/duo.mp4", label: "Duo" },
  { src: "/videos/micheal-no-sfx.mp4", label: "Micheal" },
  { src: "/videos/nike-thryve.mp4", label: "Nike Thryve" },
  { src: "/videos/roop-60fps.mp4", label: "Roop" },
  { src: "/videos/thoughts-thryve.mp4", label: "Thoughts Thryve" },
  { src: "/videos/client-details.mp4", label: "Client Details" },
] as const;

/** Set to false once real clips are in `public/videos/`. */
const USE_DEMO_PLACEHOLDERS = false;

function MuteIcon({ muted }: { muted: boolean }) {
  if (muted) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
        <path d="M16.5 12a4.5 4.5 0 0 0-2.25-3.89v2.2l2.2 2.2c.03-.17.05-.34.05-.51Zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.4 8.4 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.94 8.94 0 0 0 3.76-1.8L19.73 21 21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14.25 8.1v7.8A4.5 4.5 0 0 0 16.5 12ZM14.25 3.23v2.06a7 7 0 0 1 0 13.42v2.06c3.99-.91 7-4.49 7-8.77s-3.01-7.86-7-8.77Z" />
    </svg>
  );
}

function DemoCell({ index }: { index: number }) {
  const tones = ["#1c1c1c", "#222222", "#1a1a1a", "#242424", "#1e1e1e", "#202020"];

  return (
    <div
      className="video-grid-cell relative min-w-0 overflow-hidden border border-white/5"
      style={{ backgroundColor: tones[index % tones.length] }}
      aria-hidden="true"
    />
  );
}

function GridVideo({
  src,
  label,
  muted,
  onToggleMute,
}: {
  src: string;
  label: string;
  muted: boolean;
  onToggleMute: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = muted;
    if (!muted) {
      video.volume = 1;
      void video.play().catch(() => {});
    }
  }, [muted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const play = () => {
      void video.play().catch(() => {});
    };

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      play();
    } else {
      video.addEventListener("loadeddata", play, { once: true });
    }
  }, []);

  return (
    <div className="video-grid-cell group relative min-w-0 overflow-hidden bg-secondary">
      <video
        ref={videoRef}
        className="absolute inset-0 size-full object-cover"
        src={src}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-label={label}
      />
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? `Unmute ${label}` : `Mute ${label}`}
        className={cn(
          "landing-control absolute right-2 bottom-2 z-10 flex size-9 items-center justify-center rounded-full",
          "opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100",
          !muted && "sm:opacity-100"
        )}
      >
        <MuteIcon muted={muted} />
      </button>
    </div>
  );
}

export function VideoGrid({ className }: { className?: string }) {
  const [unmutedIndex, setUnmutedIndex] = useState<number | null>(null);

  return (
    <section
      aria-label="Selected work"
      className={cn(
        "video-grid grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {VIDEOS.map((video, index) => (
        <BlurFade
          key={video.src}
          delay={index * 0.08}
          duration={0.5}
          offset={12}
          direction="up"
          inView
          inViewMargin="0px"
          className="min-w-0"
        >
          {USE_DEMO_PLACEHOLDERS ? (
            <DemoCell index={index} />
          ) : (
            <GridVideo
              src={video.src}
              label={video.label}
              muted={unmutedIndex !== index}
              onToggleMute={() =>
                setUnmutedIndex((current) =>
                  current === index ? null : index
                )
              }
            />
          )}
        </BlurFade>
      ))}
    </section>
  );
}
