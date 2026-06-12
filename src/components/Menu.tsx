import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuData = {
  STEAKS: [
    { name: '28-Day Dry-Aged Ribeye', desc: 'Bone-in, truffle butter, crispy shallots, jus gras', price: '$68', tags: ['SIGNATURE'] },
    { name: 'A5 Wagyu Tenderloin', desc: 'Japanese A5, red wine reduction, pomme purée, microgreens', price: '$95', tags: ['SEASONAL'] },
    { name: 'Tomahawk for Two', desc: '44oz dry-aged, roasted garlic, herb butter, béarnaise', price: '$145', tags: ['SIGNATURE'] },
    { name: 'Prime Filet Mignon', desc: '6oz center cut, truffle crust, red wine jus', price: '$58' },
  ],
  SEAFOOD: [
    { name: 'Oak-Smoked Atlantic Salmon', desc: 'Cedar plank, dill crème fraîche, pickled cucumber, caviar', price: '$42' },
    { name: 'Dover Sole Meunière', desc: 'Pan-fried, brown butter, capers, lemon, parsley', price: '$54', tags: ['SEASONAL'] },
    { name: 'Maine Lobster Thermidor', desc: 'Half lobster, cognac cream, gruyère gratin', price: '$68', tags: ['SIGNATURE'] },
  ],
  STARTERS: [
    { name: 'Lobster Bisque', desc: 'Maine lobster, cognac cream, chive oil, sourdough crisp', price: '$24' },
    { name: 'Foie Gras Torchon', desc: 'Sauternes jelly, brioche, black truffle shavings', price: '$32', tags: ['SIGNATURE'] },
    { name: 'Tuna Tartare', desc: 'Yellowfin, avocado, sesame, yuzu kosho, wonton', price: '$28' },
  ],
  DESSERTS: [
    { name: 'Valrhona Chocolate Fondant', desc: '70% Guanaja, salted caramel heart, tahitian vanilla', price: '$18', tags: ['SIGNATURE'] },
    { name: 'Crème Brûlée', desc: 'Classic vanilla, seasonal fruit, tuile', price: '$14' },
    { name: 'Cheese Selection', desc: 'Five artisan cheeses, honeycomb, walnut bread', price: '$24' },
  ],
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<keyof typeof menuData>('STEAKS');

  return (
    <section id="menu" className="bg-void min-h-screen py-[100px] px-6 md:px-12 leading-[1.8]">
      {/* Header */}
      <div className="flex flex-col items-center mb-12">
        <span className="font-ui text-gold/50 tracking-[0.3em] text-[10px] md:text-xs uppercase mb-6">
          02 — THE MENU
        </span>
        <h2 className="text-center">
          <span className="block font-display italic text-white text-[clamp(48px,6vw,96px)] font-normal leading-[1.1] whitespace-nowrap">
            The Art of
          </span>
          <span className="block gold-shimmer font-display text-[clamp(48px,6vw,96px)] font-normal leading-[1.1] whitespace-nowrap">
            the Plate
          </span>
        </h2>
        <div className="w-full h-px bg-gold/10 mt-12" />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
        {(Object.keys(menuData) as Array<keyof typeof menuData>).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`relative font-ui text-[10px] md:text-xs tracking-[0.25em] px-6 py-4 uppercase transition-colors duration-500 ${
              activeCategory === cat ? 'text-gold' : 'text-silver hover:text-white'
            }`}
          >
            {cat}
            {activeCategory === cat && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-0 left-0 w-full h-px bg-gold"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gold/5 border border-gold/5 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-px"
          >
            {menuData[activeCategory].map((item, i) => (
              <motion.div
                key={item.name}
                whileHover={{ backgroundColor: '#141414' }}
                className="bg-void p-8 md:p-12 flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="flex justify-between items-start gap-6">
                  <div className="space-y-4">
                    <h3 className="font-display text-2xl md:text-3xl text-white group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="font-body italic text-silver text-sm md:text-base leading-relaxed max-w-xs">
                      {item.desc}
                    </p>
                    {item.tags && (
                      <div className="flex gap-2 pt-2">
                        {item.tags.map(tag => (
                          <span key={tag} className="font-ui text-[9px] tracking-widest text-gold/60 border border-gold/20 px-2 py-0.5 uppercase">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="font-display text-2xl text-gold">{item.price}</span>
                </div>

                {/* Animated bottom line */}
                <div className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-500 ease-out group-hover:w-full" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Disclaimer */}
      <div className="mt-20 text-center">
        <p className="font-body italic text-silver/40 text-xs italic">
          * Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.
        </p>
      </div>
    </section>
  );
}
