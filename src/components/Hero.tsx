import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  const splitToSpans = (text: string) => {
    return text.split(' ').map((word, i) => (
      <span key={i} className="word inline-block mr-[0.4em] overflow-hidden">
        {word.split('').map((char, j) => (
          <span key={j} className="char inline-block opacity-0 translate-y-[110%] rotate-x-[90deg] will-change-transform">
            {char}
          </span>
        ))}
      </span>
    ));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax Image
      gsap.to(imgRef.current, {
        y: '15%',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Entrance Animation
      const tl = gsap.timeline({ delay: 0.5 });

      const allChars = containerRef.current?.querySelectorAll('.char') || [];

      tl.to(allChars, {
        y: 0,
        opacity: 1,
        rotationX: 0,
        stagger: 0.03,
        duration: 1.2,
        ease: "power4.out"
      });

      tl.to(taglineRef.current, {
        opacity: 1,
        letterSpacing: "0.08em",
        duration: 1.2,
        ease: "power3.out"
      }, "-=0.6");

      tl.from('.scroll-indicator', {
        opacity: 0,
        y: 20,
        duration: 0.6
      }, "-=0.3");

      // Scroll Line Animation
      gsap.to('.scroll-line-inner', {
        y: 32,
        repeat: -1,
        duration: 1.2,
        ease: "power2.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="home" className="relative w-full h-screen overflow-hidden bg-black p-0">
      {/* Parallax Image Layer */}
      <div className="absolute inset-0 z-0 scale-110">
        <img
          ref={imgRef}
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000&q=90"
          alt="Luxury Restaurant"
          className="absolute top-[-15%] w-full h-[130%] object-cover brightness-[0.35] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 z-10" />
      </div>

      {/* Main Typography */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pt-10">
        <h1 
          ref={line1Ref}
          className="font-display font-black text-[clamp(120px,18vw,260px)] leading-[0.88] text-transparent tracking-[0.05em] uppercase perspective-1000 w-full text-center whitespace-nowrap block"
          style={{ WebkitTextStroke: '1px rgba(201,168,76,0.6)' }}
        >
          {splitToSpans('EMBER')}
        </h1>
        <h1 
          ref={line2Ref}
          className="font-display font-black text-[clamp(120px,18vw,260px)] leading-[0.88] text-white italic tracking-[0.05em] uppercase perspective-1000 w-full text-center whitespace-nowrap block"
        >
          {splitToSpans('& OAK')}
        </h1>
        <div className="mt-8 flex flex-col items-center">
          <p ref={taglineRef} className="font-body italic text-white/60 text-[clamp(16px,1.5vw,22px)] opacity-0">
            Where fire meets tradition
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
        <div className="w-px h-16 bg-gold/30 relative overflow-hidden">
          <div className="scroll-line-inner absolute top-0 left-0 w-full h-8 bg-gold -translate-y-8" />
        </div>
        <span className="font-ui text-silver text-[10px] tracking-[0.3em] mt-4 uppercase">Scroll</span>
      </div>

      {/* Side Elements */}
      <div className="hidden lg:block absolute bottom-10 left-12 z-30">
        <p className="font-ui text-gold/40 text-xs tracking-[0.3em] uppercase">EST. 2008</p>
      </div>
    </section>
  );
}
