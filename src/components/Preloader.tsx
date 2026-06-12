import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      }
    });

    // Animate progress bar
    tl.to(progressRef.current, {
      width: '200px',
      duration: 1.8,
      ease: 'power2.inOut',
    });

    // Fade out elements
    tl.to([textRef.current, '.progress-container'], {
      opacity: 0,
      duration: 0.5,
      delay: 0.2
    });

    // Reveal main site with clip-path
    tl.to(preloaderRef.current, {
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.8,
      ease: 'power4.inOut'
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center pointer-events-none"
    >
      <div ref={textRef} className="font-ui text-white tracking-[0.5em] text-[14px] uppercase mb-8">
        EMBER & OAK
      </div>
      <div className="progress-container w-[200px] h-[1px] bg-white/20 relative">
        <div 
          ref={progressRef} 
          className="absolute left-0 top-0 h-full bg-gold w-0"
        />
      </div>
    </div>
  );
}
