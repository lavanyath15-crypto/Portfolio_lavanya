import { useEffect, useRef } from "react";

interface Props {
  name: string;
  src: string;
}

/** Mounted when the reader presses play, so nothing downloads before that. */
const ProjectVideo = ({ name, src }: Props) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.focus({ preventScroll: true });
    // Starts as soon as there is something to show; autoPlay waits for far more.
    // If the browser refuses, the controls are still there.
    video.play().catch(() => {});
    // Pause once the card is mostly off screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={src.replace(".mp4", ".webp")}
      aria-label={`${name}: short product video with music`}
      data-cursor="disable"
      controls
      playsInline
      onPlay={(event) => {
        for (const other of document.querySelectorAll("video"))
          if (other !== event.currentTarget) other.pause();
      }}
    />
  );
};

export default ProjectVideo;
