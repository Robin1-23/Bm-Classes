'use client';

import React, { forwardRef, useEffect, useRef, useState } from 'react';

// Muted looping preview that fetches metadata/frame when near the viewport
// (via poster or #t=0.5 hint) so cards never sit as blank dark boxes.
const LazyVideo = forwardRef(function LazyVideo({ src, poster, className = '', onLoadedData, onError, ...props }, forwardedRef) {
  const localRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = localRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setLoaded(true);
      },
      { rootMargin: '300px 0px', threshold: 0.01 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = localRef.current;
    if (!video || !loaded || failed) return;
    if (inView) video.play().catch(() => {});
    else video.pause();
  }, [inView, loaded, failed]);

  const setRefs = (node) => {
    localRef.current = node;
    if (typeof forwardedRef === 'function') forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  // Append #t=0.5 when no poster is supplied so browsers decode a visible frame
  const videoSrc = loaded && src ? (poster || src.includes('#') ? src : `${src}#t=0.5`) : undefined;

  return (
    <video
      ref={setRefs}
      src={videoSrc}
      poster={poster}
      muted
      loop
      playsInline
      preload={loaded ? 'metadata' : 'none'}
      onLoadedData={(e) => {
        setReady(true);
        onLoadedData?.(e);
      }}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
      className={`transition-opacity duration-300 ${ready || poster ? 'opacity-100' : 'opacity-0'} ${className}`}
      {...props}
    />
  );
});

export default LazyVideo;
