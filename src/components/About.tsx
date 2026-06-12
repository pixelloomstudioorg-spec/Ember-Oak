import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line by line reveal
      const lines = sectionRef.current?.querySelectorAll('.quote-line-inner') || [];
      
      gsap.from(lines, {
        y: '100%',
        stagger: 0.15,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: quoteRef.current,
          start: 'top 80%',
        },
      });

      // Images Clip Path Reveal
      const images = gsap.utils.toArray('.about-img-container') as HTMLElement[];
      images.forEach((img) => {
        const innerImg = img.querySelector('img');
        
        gsap.fromTo(img, 
          { clipPath: "inset(100% 0 0 0)" },
          { 
            clipPath: "inset(0% 0 0 0)",
            duration: 1.4,
            ease: "power4.out",
            scrollTrigger: {
              trigger: img,
              start: "top 85%",
            }
          }
        );

        gsap.from(innerImg, {
          scale: 1.2,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: img,
            start: "top 85%",
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="bg-black flex flex-col md:flex-row min-h-screen py-[120px]">
      {/* Left (Sticky) */}
      <div className="w-full md:w-1/2 h-[50vh] md:h-screen md:sticky top-0 flex flex-col justify-center px-10 md:px-24">
        <span className="font-ui text-gold/50 tracking-[0.3em] text-[10px] md:text-xs uppercase mb-8 block">
          01 — OUR STORY
        </span>

        <div ref={quoteRef} className="mb-8">
          <div className="overflow-hidden mb-2">
            <p className="quote-line-inner font-display text-[clamp(36px,4vw,64px)] text-white font-normal leading-tight h-full block">Fine dining</p>
          </div>
          <div className="overflow-hidden mb-2">
            <p className="quote-line-inner font-display text-[clamp(36px,4vw,64px)] text-white font-normal leading-tight h-full block">is not a meal.</p>
          </div>
          <div className="overflow-hidden mb-2">
            <p className="quote-line-inner font-display text-[clamp(36px,4vw,64px)] text-white font-normal leading-tight h-full block">It is a memory.</p>
          </div>
        </div>

        <div className="hr-gold mb-8" />

        <p className="font-body text-silver text-base md:text-lg leading-[1.8] max-w-sm mb-12">
          Ember & Oak was born from a singular obsession — the transformative power of fire and time. Every dish is a composition. Every visit, a memory.
        </p>

        {/* Stats */}
        <div className="flex gap-16">
          <div className="space-y-1">
            <p className="font-display text-4xl text-gold">28</p>
            <p className="font-ui text-silver/40 text-[9px] tracking-widest uppercase">Steaks</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-4xl text-gold">12</p>
            <p className="font-ui text-silver/40 text-[9px] tracking-widest uppercase">Chefs</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-4xl text-gold">100%</p>
            <p className="font-ui text-silver/40 text-[9px] tracking-widest uppercase">Organic</p>
          </div>
        </div>
      </div>

      {/* Right (Scrolling) */}
      <div className="w-full md:w-1/2 py-20 px-10 md:px-20 space-y-32">
        <div className="about-img-container h-[50vh] md:h-[75vh] w-full relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800" 
            alt="Interior" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="text-right">
          <p className="font-body italic text-gold/60 text-sm tracking-wide">
            — Chef Marco Aurelio, Head Chef since 2016
          </p>
        </div>

        <div className="about-img-container h-[40vh] md:h-[55vh] w-full relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1544025162-d76694265947?w=800" 
            alt="Food presentation" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="about-img-container h-[50vh] md:h-[65vh] w-full relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800" 
            alt="Atmosphere" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
