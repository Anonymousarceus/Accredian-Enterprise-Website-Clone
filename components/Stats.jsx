'use client';

import { useEffect, useRef, useState } from 'react';
import { stats } from '../data/mock';

const formatCount = (current, value) => {
  if (value >= 1000) {
    return `${Math.max(1, Math.floor(current / 1000))}K+`;
  }
  return `${Math.max(1, Math.floor(current))}+`;
};

export default function Stats() {
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const duration = 1500;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCounts(stats.map((item) => item.value * progress));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [started]);

  return (
    <section id="stats" className="section-wrap py-20" ref={sectionRef}>
      <div className="text-center">
        <h2 className="text-4xl font-bold text-textDark md:text-5xl">
          Our <span className="text-primary">Track Record</span>
        </h2>
        <p className="mt-3 text-lg text-textGray">
          The Numbers Behind <span className="font-medium text-primary">Our Success</span>
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {stats.map((item, index) => (
          <div key={item.label} className="relative px-6 text-center">
            {index > 0 ? <span className="absolute -left-1 top-4 hidden h-28 w-px bg-slate-200 md:block" /> : null}
            <div className="mx-auto">
              <div className="stat-pill min-w-[130px]">
                <span className="text-4xl font-extrabold text-primary">{started ? Math.floor(counts[index]) : 0}</span>
              </div>
            </div>
            <p className="mx-auto mt-5 max-w-[260px] text-base leading-relaxed text-slate-700">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
