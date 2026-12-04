import { useEffect, useRef, useState } from 'react';
import { siteContent, VideoSlotKey } from '../../config/siteContent';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface AIVideoProps {
  slot: VideoSlotKey;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  overlayClassName?: string;
  badgeText?: string;
}

/**
 * Reusable AI Video slot component.
 * Renders the WebP poster immediately with lazy IntersectionObserver video hydration,
 * WebM + MP4 sources, and graceful fallback to the poster when video files are not yet added
 * or when the user prefers reduced motion.
 */
export function AIVideo({
  slot,
  className = '',
  aspectClass,
  priority = false,
  overlayClassName = '',
  badgeText,
}: AIVideoProps) {
  const config = siteContent.videoSlots[slot];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [inView, setInView] = useState<boolean>(priority);
  const [videoReady, setVideoReady] = useState<boolean>(false);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);

  useEffect(() => {
    if (priority || inView) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [priority, inView]);

  useEffect(() => {
    if (!videoReady || !videoRef.current || reducedMotion) return;
    videoRef.current.play().catch(() => {
      // Autoplay blocked by browser policy; poster remains visible underneath.
    });
  }, [videoReady, reducedMotion]);

  const appliedAspect = aspectClass ?? config.aspectClass;
  const shouldRenderVideo = inView && !reducedMotion && !videoFailed;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#0B1F4B] ${appliedAspect} ${className}`}
      data-video-slot={config.id}
    >
      <img
        src={config.poster}
        alt={config.title}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700"
      />

      {shouldRenderVideo && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload={priority ? 'metadata' : 'none'}
          poster={config.poster}
          aria-label={config.title}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={config.webm} type="video/webm" onError={() => setVideoFailed(true)} />
          <source src={config.mp4} type="video/mp4" onError={() => setVideoFailed(true)} />
        </video>
      )}

      {overlayClassName && <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />}

      {badgeText && (
        <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B1F4B]/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md border border-white/15">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFC20E]" aria-hidden="true" />
          {badgeText}
        </span>
      )}
    </div>
  );
}
