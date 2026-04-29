import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

const checks = ['Tailored Solutions', 'Industry Insights', 'Expert Guidance'];

export default function Hero({ onEnquire }) {
  return (
    <section className="section-wrap pt-8 md:pt-10">
      <div className="hero-fade relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-r from-[#EFF6FF] via-[#F8FBFF] to-[#EEF5FF] px-6 py-10 md:px-12 md:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-[38px] font-extrabold leading-tight text-textDark md:text-[56px]">
              Next-Gen <span className="text-primary">Expertise</span>
              <br />
              For Your <span className="text-primary">Enterprise</span>
            </h1>
            <p className="mt-6 text-lg text-slate-700">
              Cultivate high-performance
              <br />
              teams through expert learning.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700">
              {checks.map((item) => (
                <p className="inline-flex items-center gap-2" key={item}>
                  <CheckCircle2 size={18} className="text-green-600" />
                  {item}
                </p>
              ))}
            </div>

            <button
              onClick={onEnquire}
              className="mt-8 rounded-lg bg-primary px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Enquire Now
            </button>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative mx-auto h-[340px] w-full max-w-[480px] overflow-hidden rounded-xl">
              <Image
                src="/immm.png"
                alt="Business professionals"
                fill
                className="object-cover "
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#EFF6FF]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
