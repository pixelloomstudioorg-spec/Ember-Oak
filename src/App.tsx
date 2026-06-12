import { useEffect, useState, Suspense, lazy } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Preloader from './components/Preloader';

// Lazy load sections
const About = lazy(() => import('./components/About'));
const Menu = lazy(() => import('./components/Menu'));
const Experience = lazy(() => import('./components/Experience'));
const Reservations = lazy(() => import('./components/Reservations'));
const Footer = lazy(() => import('./components/Footer'));

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Custom Cursor Logic
    const cursor = document.querySelector('.cursor') as HTMLElement;
    const follower = document.querySelector('.cursor-follower') as HTMLElement;
    
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (cursor) {
        cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const updateFollower = () => {
      // Lerp for smooth lag
      followerX += (mouseX - 20 - followerX) * 0.15;
      followerY += (mouseY - 20 - followerY) * 0.15;
      
      if (follower) {
        follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
      }
      requestAnimationFrame(updateFollower);
    };

    window.addEventListener('mousemove', onMouseMove);
    requestAnimationFrame(updateFollower);

    // Hover effects
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        cursor?.classList.add('scale-[2.5]');
        follower?.classList.add('opacity-50');
      }
      if (target.tagName === 'IMG') {
        follower?.classList.add('w-[80px]', 'h-[80px]', 'translate-x-[-20px]', 'translate-y-[-20px]');
        cursor?.classList.add('opacity-0');
      }
    };

    const handleMouseOut = () => {
      cursor?.classList.remove('scale-[2.5]', 'opacity-0');
      follower?.classList.remove('opacity-50', 'w-[80px]', 'h-[80px]', 'translate-x-[-20px]', 'translate-y-[-20px]');
    };

    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <main className="relative bg-black min-h-screen">
      <div className="cursor hidden md:block" />
      <div className="cursor-follower hidden md:block" />

      <Preloader onComplete={() => setLoading(false)} />
      
      <AnimatePresence>
        {!loading && (
          <div key="content">
            <Navbar />
            <Hero />
            <Suspense fallback={null}>
              <About />
              <Menu />
              <Experience />
              <Reservations />
              <Footer />
            </Suspense>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
