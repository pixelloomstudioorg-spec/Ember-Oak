export default function Footer() {
  return (
    <footer className="bg-void border-t border-gold/10">
      <div className="max-w-[1440px] mx-auto py-24 px-10 md:px-20 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
        
        {/* Logo Area */}
        <div className="md:col-span-4">
          <h2 className="font-ui tracking-[0.3em] text-sm text-white mb-2">EMBER & OAK</h2>
          <p className="font-ui text-gold/40 text-[10px] tracking-widest uppercase mb-4">
            Est. 2008 · New York
          </p>
          <div className="hr-gold mb-6" />
          <p className="font-body italic text-silver/60 leading-relaxed max-w-[480px]">
            Where fire meets tradition
          </p>
        </div>

        {/* Explore */}
        <div className="md:col-span-2 md:col-start-7">
          <h4 className="font-ui text-white text-[9px] tracking-[0.25em] uppercase mb-8 opacity-50">EXPLORE</h4>
          <ul className="flex flex-col gap-4">
            {['About', 'Menu', 'Experience', 'Reserve', 'Private Dining', 'Press'].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item.toLowerCase()}`} 
                  className="font-ui text-silver/60 text-[10px] tracking-[0.15em] uppercase hover:text-gold transition-colors duration-300"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Visit */}
        <div className="md:col-span-3">
          <h4 className="font-ui text-white text-[9px] tracking-[0.25em] uppercase mb-8 opacity-50">VISIT</h4>
          <div className="font-body text-silver/60 text-sm leading-[2.2]">
            <p>123 Firewood Lane</p>
            <p>New York, NY 10001</p>
            <div className="h-4" />
            <p>Tue–Sun, 5PM–11PM</p>
            <p>+1 212 555 0182</p>
          </div>
        </div>

        {/* Follow */}
        <div className="md:col-span-2">
          <h4 className="font-ui text-white text-[9px] tracking-[0.25em] uppercase mb-8 opacity-50">FOLLOW</h4>
          <ul className="flex flex-col gap-4">
            {['Instagram', 'Twitter', 'Facebook'].map((social) => (
              <li key={social}>
                <a 
                  href="#" 
                  className="font-ui text-silver/60 text-[10px] tracking-widest uppercase hover:text-gold transition-colors duration-300"
                >
                  {social}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-10 px-10 md:px-20">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-ui text-silver/30 text-[9px] tracking-widest uppercase">
            © 2024 Ember & Oak
          </span>
          <span className="font-body italic text-silver/20 text-xs tracking-wide">
            Crafted with intent
          </span>
        </div>
      </div>
    </footer>
  );
}
