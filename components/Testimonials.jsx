'use client';

import { useMemo, useState } from 'react';
import { testimonials } from '../data/mock';

export default function Testimonials() {
  const slides = useMemo(() => {
    const result = [];
    for (let i = 0; i < testimonials.length; i += 2) {
      result.push(testimonials.slice(i, i + 2));
    }
    return result;
  }, []);

  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section id="testimonials" className="section-wrap py-20">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-textDark md:text-5xl">
          Testimonials from <span className="text-primary">Our Partners</span>
        </h2>
        <p className="mt-3 text-lg text-textGray">
          What <span className="text-primary">Our Clients</span> Are Saying
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {slides[currentSlide].map((item) => (
          <article key={item.company} className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-5">
              {item.company === 'Bayer' ? (
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-transparent bg-gradient-to-r from-green-500 to-blue-500 p-[2px]">
                  <span className="flex h-full w-full items-center justify-center rounded-full bg-white text-[10px] font-bold text-slate-700">
                    BAYER
                  </span>
                </div>
              ) : (
                <p className="text-3xl font-extrabold" style={{ color: item.color }}>
                  {item.company}
                </p>
              )}
            </div>
            <p className="leading-relaxed text-textGray">&quot;{item.quote}&quot;</p>
          </article>
        ))}
      </div>

      <div className="mt-8 flex justify-center gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-3 w-3 rounded-full transition ${idx === currentSlide ? 'bg-primary' : 'bg-slate-300'}`}
          />
        ))}
      </div>
    </section>
  );
}
