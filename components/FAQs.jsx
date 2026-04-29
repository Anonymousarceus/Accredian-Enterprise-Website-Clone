'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/mock';

const categories = Object.keys(faqs);

export default function FAQs({ onEnquire }) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [openItem, setOpenItem] = useState(0);

  return (
    <section id="faqs" className="section-wrap py-20">
      <h2 className="text-left text-4xl font-bold text-textDark md:text-5xl">
        Frequently Asked <span className="text-primary">Questions</span>
      </h2>

      <div className="mt-10 grid gap-8 lg:grid-cols-10">
        <div className="space-y-4 lg:col-span-3">
          {categories.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setOpenItem(0);
                }}
                className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                  active
                    ? 'border-blue-100 bg-white text-primary shadow-[0_8px_24px_rgba(37,99,235,0.14)]'
                    : 'border-slate-200 text-slate-600 hover:border-blue-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="space-y-4 lg:col-span-7">
          {faqs[activeCategory].map((item, idx) => {
            const isOpen = openItem === idx;
            return (
              <article key={item.q} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <button
                  onClick={() => setOpenItem(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <span className="font-semibold text-textDark">{item.q}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-textGray">{item.a}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-10 text-center">
        <button
          onClick={onEnquire}
          className="rounded-lg bg-primary px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Enquire Now
        </button>
      </div>
    </section>
  );
}
