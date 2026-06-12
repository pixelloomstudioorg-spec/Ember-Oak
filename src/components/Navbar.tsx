import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'Reserve', href: '#reserve' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full h-20 z-50 transition-all duration-700 flex items-center px-12 justify-between ${
        isScrolled 
          ? 'bg-black/90 backdrop-blur-[20px] border-b border-gold/10' 
          : 'bg-transparent'
      }`}
    >
      {/* Brand */}
      <a 
        href="#" 
        className="font-ui text-white tracking-[0.25em] text-sm uppercase hover:text-gold transition-colors duration-300"
      >
        EMBER & OAK
      </a>

      {/* Nav Links */}
      <div className="hidden md:flex items-center space-x-12">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="group relative font-ui text-silver tracking-[0.2em] text-xs uppercase hover:text-white transition-colors py-2"
          >
            {link.name}
            <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 ease-out group-hover:w-full" />
          </a>
        ))}
      </div>

      {/* Reserve Button */}
      <a
        href="#reserve"
        className="border border-gold/40 text-gold font-ui tracking-[0.15em] text-xs uppercase px-8 py-3 hover:bg-gold hover:text-black transition-all duration-300"
      >
        Reserve a Table
      </a>
    </nav>
  );
}
