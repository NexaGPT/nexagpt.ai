'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ProductVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  // Autoplay muted when section comes into view
  useEffect(() => {
    if (isInView && videoRef.current && !started) {
      videoRef.current.muted = true;
      videoRef.current.play().then(() => {
        setPlaying(true);
        setStarted(true);
        setMuted(true);
      }).catch(() => {});
    }
  }, [isInView, started]);

  function handlePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (!started) {
      v.muted = false;
      setMuted(false);
    }
    v.play();
    setPlaying(true);
    setStarted(true);
  }

  function handlePause() {
    videoRef.current?.pause();
    setPlaying(false);
  }

  function togglePlay() {
    playing ? handlePause() : handlePlay();
  }

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }

  function handleTimeUpdate() {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress((v.currentTime / v.duration) * 100);
  }

  function handleLoadedMetadata() {
    if (videoRef.current) setDuration(videoRef.current.duration);
  }

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const v = videoRef.current;
    if (!v) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    v.currentTime = pct * v.duration;
  }

  function formatTime(s: number) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  }

  const currentTime = duration ? (progress / 100) * duration : 0;

  return (
    <section ref={sectionRef} className="section bg-white overflow-hidden">
      <div className="container-lg">

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge bg-indigo-50 text-primary mb-3">Product Tour</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            See NexaGPT in Action
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Watch how teams go from zero to a live AI chatbot in under 5 minutes —
            no engineers, no code, no waiting.
          </p>
        </motion.div>

        {/* Video frame */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow behind frame */}
          <div className="absolute -inset-6 bg-gradient-to-b from-indigo-100/60 via-purple-50/30 to-transparent rounded-3xl -z-10 blur-2xl" />

          {/* Browser chrome wrapper */}
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 ring-1 ring-black/5 bg-gray-900">

            {/* Chrome bar */}
            <div className="bg-gray-100 px-5 py-3 flex items-center gap-2.5 border-b border-gray-200">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
              <div className="flex-1 flex justify-center">
                <div className="bg-white rounded-md px-4 py-1 text-xs text-gray-400 text-center select-none w-52 font-medium">
                  nexagpt.in — Product Tour
                </div>
              </div>
            </div>

            {/* Video + overlay */}
            <div className="relative group cursor-pointer" onClick={togglePlay}>
              <video
                ref={videoRef}
                src="/videos/nexagpt-explainer.mp4"
                className="w-full h-auto block"
                preload="metadata"
                playsInline
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => { setPlaying(false); setProgress(100); }}
              />

              {/* Dark overlay when paused */}
              {!playing && (
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity">
                  <div className="w-20 h-20 rounded-full bg-white/90 shadow-xl flex items-center justify-center hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-indigo-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Pause icon on hover when playing */}
              {playing && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-black/40 flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Muted badge — click to unmute */}
              {muted && started && (
                <button
                  onClick={(e) => { e.stopPropagation(); toggleMute(); }}
                  className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/60 text-white text-xs font-medium px-3 py-1.5 rounded-full hover:bg-black/80 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                  </svg>
                  Click to unmute
                </button>
              )}
            </div>

            {/* Custom controls bar */}
            <div className="bg-gray-900 px-4 py-3 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>

              {/* Play/Pause */}
              <button onClick={togglePlay} className="text-white hover:text-indigo-400 transition-colors shrink-0">
                {playing ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              {/* Time */}
              <span className="text-gray-400 text-xs font-mono shrink-0 w-24">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

              {/* Progress bar */}
              <div
                className="flex-1 h-1.5 bg-gray-700 rounded-full cursor-pointer group/bar relative"
                onClick={seek}
              >
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover/bar:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Mute */}
              <button onClick={toggleMute} className="text-gray-400 hover:text-white transition-colors shrink-0">
                {muted ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                  </svg>
                )}
              </button>

              {/* Fullscreen */}
              <button
                onClick={() => videoRef.current?.requestFullscreen()}
                className="text-gray-400 hover:text-white transition-colors shrink-0"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Three trust chips below video */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {[
            { icon: '⚡', text: 'Live in 5 minutes' },
            { icon: '🎯', text: 'No code required' },
            { icon: '🔒', text: '14-day free trial' },
          ].map(({ icon, text }) => (
            <span
              key={text}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium"
            >
              {icon} {text}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
