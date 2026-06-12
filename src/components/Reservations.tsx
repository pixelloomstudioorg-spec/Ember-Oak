import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Reservations() {
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  return (
    <section id="reserve" className="bg-black min-h-screen flex flex-col md:flex-row border-t border-white/5">
      {/* Left - Image */}
      <div className="w-full md:w-1/2 h-[40vh] md:h-screen relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1432139509613-5c4255815697?w=1000" 
          alt="Atmosphere" 
          className="w-full h-full object-cover grayscale-[0.2]"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-12">
          <p className="font-display italic text-white/80 text-[6vw] md:text-4xl text-center leading-relaxed">
            "A table awaits."
          </p>
        </div>
      </div>

      {/* Right - Form */}
      <div className="w-full md:w-1/2 bg-void p-10 md:p-20 flex flex-col justify-center">
        <span className="font-ui text-gold/50 tracking-[0.3em] text-[10px] md:text-xs uppercase mb-6">
          04 — RESERVATIONS
        </span>
        
        <h2 className="font-display text-[clamp(48px,6vw,96px)] text-white font-normal mb-6 leading-[1.0] whitespace-nowrap">
          Book Your<br />Evening
        </h2>
        <p className="font-body italic text-silver/60 text-sm mb-12">
          Tuesday through Sunday, 5PM — 11PM
        </p>

        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 font-body text-white text-lg focus:outline-none focus:border-gold transition-colors placeholder:text-silver/50"
                />
              </div>
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  required
                  className="w-full bg-transparent border-b border-white/20 py-4 font-body text-white text-lg focus:outline-none focus:border-gold transition-colors placeholder:text-silver/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="relative">
                <label className="font-ui text-[9px] tracking-widest text-gold/60 uppercase block mb-2">Date</label>
                <input 
                  type="date" 
                  required
                  className="w-full bg-transparent border-b border-white/20 pb-4 font-body text-white text-lg focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div className="relative">
                <label className="font-ui text-[9px] tracking-widest text-gold/60 uppercase block mb-2">Time</label>
                <select className="w-full bg-transparent border-b border-white/20 pb-4 font-body text-white text-lg focus:outline-none focus:border-gold transition-colors appearance-none">
                  <option className="bg-void">17:00</option>
                  <option className="bg-void">18:00</option>
                  <option className="bg-void">19:00</option>
                  <option className="bg-void">20:00</option>
                  <option className="bg-void">21:00</option>
                  <option className="bg-void">22:00</option>
                </select>
              </div>
            </div>

            <div>
              <label className="font-ui text-[9px] tracking-widest text-gold/60 uppercase block mb-2">Party Size</label>
              <select className="w-full bg-transparent border-b border-white/20 pb-4 font-body text-white text-lg focus:outline-none focus:border-gold transition-colors appearance-none">
                {[1, 2, 3, 4, 5, 6, 8, 10, 12].map(n => (
                  <option key={n} value={n} className="bg-void">{n} Guests</option>
                ))}
              </select>
            </div>

            <div>
              <textarea 
                placeholder="Special Requests" 
                rows={3}
                className="w-full bg-transparent border-b border-white/20 py-4 font-body text-white text-lg focus:outline-none focus:border-gold transition-colors placeholder:text-silver/50 resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gold text-black font-ui tracking-[0.2em] text-xs h-16 transition-all hover:bg-transparent hover:text-gold border border-gold"
            >
              CONFIRM RESERVATION
            </motion.button>
          </form>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-20 flex flex-col items-center text-center space-y-6"
          >
            <div className="w-20 h-20 rounded-full border border-gold flex items-center justify-center text-gold text-4xl">
              ✦
            </div>
            <h3 className="font-display text-4xl text-white uppercase tracking-wider">
              See you tonight
            </h3>
            <p className="font-body text-silver text-lg max-w-xs">
              Your table is secured. We've sent a luxury confirmation pack to your email.
            </p>
            <button 
              onClick={() => setIsSuccess(false)}
              className="font-ui text-gold text-[10px] tracking-widest uppercase mt-4 underline underline-offset-8"
            >
              Make another booking
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
