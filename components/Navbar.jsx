'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Stats', href: '#stats' },
  { label: 'Clients', href: '#clients' },
  { label: 'Accredian Edge', href: '#accredian-edge' },
  { label: 'CAT', href: '#cat' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Testimonials', href: '#testimonials' }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', onScroll);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const linkClass = (href) =>
    `border-b-2 pb-1 text-sm transition ${
      active === href ? 'border-primary text-primary' : 'border-transparent text-slate-700 hover:text-primary'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition ${scrolled ? 'border-b border-slate-200' : 'border-b border-transparent'}`}
      id="home"
    >
      <div className="section-wrap flex h-20 items-center justify-between">
        <a href="#home" className="leading-tight">
          <p className="text-3xl font-bold text-primary">accredian</p>
          <p className="text-xs text-slate-500">credentials that matter</p>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={linkClass(link.href)}>
              {link.label}
            </a>
          ))}
        </nav>

        <button className="rounded-md p-2 text-slate-700 lg:hidden" onClick={() => setMenuOpen((prev) => !prev)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen ? (
        <nav className="border-t border-slate-100 bg-white px-4 pb-4 pt-3 lg:hidden">
          <div className="section-wrap flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`w-fit border-b-2 pb-1 text-sm ${
                  active === link.href ? 'border-primary text-primary' : 'border-transparent text-slate-700'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
