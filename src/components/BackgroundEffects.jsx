import React, { useEffect, useRef } from 'react';
import { useTheme, THEMES } from '../context/ThemeContext';
import gsap from 'gsap';

export default function BackgroundEffects() {
  const { theme } = useTheme();
  const orb1Ref = useRef(null);
  const orb2Ref = useRef(null);
  const orb3Ref = useRef(null);

  useEffect(() => {
    // GSAP floating ambient animation
    const ctx = gsap.context(() => {
      gsap.to(orb1Ref.current, {
        x: '+=60',
        y: '+=80',
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      gsap.to(orb2Ref.current, {
        x: '-=70',
        y: '+=50',
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1
      });

      gsap.to(orb3Ref.current, {
        x: '+=40',
        y: '-=60',
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 2
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-mesh-pattern opacity-60" />

      {/* Ambient Orb 1 - Deep Purple */}
      <div
        ref={orb1Ref}
        className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[110px] transition-all duration-700 ${
          theme === THEMES.LIGHT
            ? 'bg-purple-300/35'
            : theme === THEMES.DARK
            ? 'bg-slate-800/25'
            : 'bg-purple-600/20'
        }`}
      />

      {/* Ambient Orb 2 - Deep Indigo & Blue */}
      <div
        ref={orb2Ref}
        className={`absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full blur-[130px] transition-all duration-700 ${
          theme === THEMES.LIGHT
            ? 'bg-indigo-200/50'
            : theme === THEMES.DARK
            ? 'bg-sky-900/15'
            : 'bg-indigo-600/25'
        }`}
      />

      {/* Ambient Orb 3 - Cyan / Violet Glow Accent */}
      <div
        ref={orb3Ref}
        className={`absolute -bottom-32 left-1/3 w-[32rem] h-[32rem] rounded-full blur-[140px] transition-all duration-700 ${
          theme === THEMES.LIGHT
            ? 'bg-blue-200/40'
            : theme === THEMES.DARK
            ? 'bg-indigo-950/30'
            : 'bg-blue-500/15'
        }`}
      />
    </div>
  );
}
