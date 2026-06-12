import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const panels = [
  {
    order: '03',
    label: 'THE SPACE',
    heading: 'Designed\nfor Intimacy',
    desc: 'An architectural dialogue between industrial grit and refined elegance. Hand-charred oak panels meet brushed gold accents in a space designed to disappear as your meal takes center stage.',
    img: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1200',
    layout: 'img-left'
  },
  {
    order: '04',
    label: 'PRIVATE DINING',
    heading: 'Private\nDining',
    desc: 'Our private salons offer a sanctuary for discrete celebrations and corporate milestones. Each event is custom-curated with bespoke menus and dedicated service teams.',
    img: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=1200',
    layout: 'img-right'
  }
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panelsElements = gsap.utils.toArray('.experience-panel') as HTMLElement[];
      
      panelsElements.forEach((panel) => {
        gsap.fromTo(panel, 
          { clipPath: "inset(0 0 100% 0)" },
          { 
            clipPath: "inset(0 0 0% 0)",
            duration: 1.4,
            ease: "power4.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 90%",
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="bg-black py-[80px]">
      {panels.map((panel, idx) => (
        <div 
          key={idx} 
          className={`experience-panel h-screen w-full flex flex-col ${panel.layout === 'img-left' ? 'md:flex-row' : 'md:flex-row-reverse'} overflow-hidden relative mb-10 last:mb-0 border-b border-white/5`}
        >
          {/* Image Side */}
          <div className="w-full md:w-[60%] h-[50vh] md:h-full relative overflow-hidden p-10 md:p-20 bg-black">
            <img 
              src={panel.img} 
              alt={panel.label} 
              className="w-full h-full object-cover grayscale-[0.2] contrast-[1.1] border border-white/10"
            />
            <div className="absolute inset-0 bg-black/20 pointer-events-none" />
          </div>

          {/* Content Side */}
          <div className="w-full md:w-[40%] h-[50vh] md:h-full bg-void flex flex-col justify-center px-10 md:px-20 py-20 relative">
            <span className="font-ui text-gold/50 tracking-[0.3em] text-[10px] uppercase mb-6">
              {panel.order} — {panel.label}
            </span>
            <h3 className="font-display text-[clamp(48px,6vw,96px)] text-white leading-[1.0] mb-8 whitespace-pre-line font-normal">
              {panel.heading}
            </h3>
            <p className="font-body text-silver text-base md:text-lg leading-[1.8] max-w-[480px] mb-12">
              {panel.desc}
            </p>
            {panel.label === 'PRIVATE DINING' && (
              <button className="self-start border border-gold text-gold font-ui tracking-[0.2em] text-[10px] uppercase px-10 py-4 hover:bg-gold hover:text-black transition-all duration-500">
                Enquire
              </button>
            )}
          </div>
        </div>
      ))}

      {/* Hero Experience Shot */}
      <div className="experience-panel h-screen w-full relative overflow-hidden p-10 md:p-32 bg-black mt-10">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=2000" 
          alt="Kitchen" 
          className="w-full h-full object-cover brightness-[0.4] border border-white/5"
        />
        <div className="absolute inset-10 md:inset-32 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-20 left-0 w-full text-center px-6 md:bottom-40">
          <h3 className="font-display text-[clamp(48px,6vw,96px)] text-white leading-[1.0] font-normal">
            Precision<br />and Fire
          </h3>
        </div>
      </div>
    </section>
  );
}
