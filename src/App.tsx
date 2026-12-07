import { useEffect, useState } from 'react';
import Navigation, { type NavItem } from './components/Navigation';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Contact from './components/Contact';
import MusicPlayer from './components/MusicPlayer';

const navItems: NavItem[] = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'about', label: 'About Us / What We Offer' },
  { id: 'contact', label: 'Contact / Commission' },
];

export default function App() {
  const [activeId, setActiveId] = useState(navItems[0].id);

  useEffect(() => {
    const update = () => {
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = navItems[0].id;
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActiveId(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      <Navigation items={navItems} activeId={activeId} />
      <MusicPlayer />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Contact />
      </main>
    </>
  );
}
