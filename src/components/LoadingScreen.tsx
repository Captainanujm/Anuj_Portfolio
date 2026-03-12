'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      // Animate out
      const tl = gsap.timeline({
        onComplete: () => {
          setShow(false);
          onComplete();
        },
      });

      tl.to('.loader-progress-text', { opacity: 0, y: -20, duration: 0.3 })
        .to('.loader-bar-container', { opacity: 0, scaleX: 0, duration: 0.4 }, '-=0.1')
        .to('.loader-name', { y: -40, opacity: 0, duration: 0.5 }, '-=0.2')
        .to('.loader-tagline', { y: -30, opacity: 0, duration: 0.4 }, '-=0.3')
        .to(containerRef.current, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.8,
          ease: 'power4.inOut',
        }, '-=0.1');
    }
  }, [progress, onComplete]);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        '.loader-name',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.2 }
      );
      gsap.fromTo(
        '.loader-tagline',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.5 }
      );
    }
  }, []);

  if (!show) return null;

  return (
    <div
      ref={containerRef}
      className="loading-screen"
      style={{ clipPath: 'inset(0 0 0 0)' }}
    >
      <div ref={textRef} className="loading-content">
        {/* Animated dots background */}
        <div className="loading-dots">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="loading-dot"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.1, 0.5, 0.1],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="loader-name">
          <span className="loader-name-first">Anuj</span>
          <span className="loader-name-last">Mishra</span>
        </div>
        <p className="loader-tagline">Full Stack Developer</p>

        {/* Progress bar */}
        <div className="loader-bar-container">
          <div className="loader-bar">
            <motion.div
              className="loader-bar-fill"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
        <p className="loader-progress-text">
          {Math.min(Math.round(progress), 100)}%
        </p>
      </div>
    </div>
  );
}
