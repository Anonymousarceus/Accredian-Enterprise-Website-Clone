import Image from 'next/image';
import { BriefcaseBusiness, CheckCircle2, GraduationCap, MonitorCheck, MonitorX } from 'lucide-react';

const audienceCards = [
  {
    icon: MonitorCheck,
    title: 'Tech Professionals',
    desc: 'Enhance expertise, embrace tech, drive innovation.'
  },
  {
    icon: MonitorX,
    title: 'Non-Tech Professionals',
    desc: 'Adapt digitally, collaborate in tech environments.'
  },
  {
    icon: GraduationCap,
    title: 'Emerging Professionals',
    desc: 'Develop powerful skills for rapid career growth.'
  },
  {
    icon: BriefcaseBusiness,
    title: 'Senior Professionals',
    desc: 'Strengthen leadership, enhance strategic decisions.'
  }
];

const circles = [
  {
    icon: '📋',
    title: 'Concept',
    desc: 'Foundational knowledge for deep subject understanding.'
  },
  {
    icon: '⚙️',
    title: 'Application',
    desc: 'Practical implementation through real-world scenarios.'
  },
  {
    icon: '⚙️⚙️',
    title: 'Tools',
    desc: 'Resources and techniques for effective skill mastery.'
  }
];

export default function CAT() {
  return (
    <section id="cat" className="py-20">
      <div className="section-wrap">
        <div className="blue-rings overflow-hidden rounded-2xl bg-primary p-8 text-white md:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-blue-100">Who Should Join?</p>
              <h2 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">
                Strategic Skill
                <br />
                Enhancement
              </h2>
              <div className="relative mt-6 h-44 overflow-hidden rounded-xl md:h-56">
                <Image
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=900&q=80"
                  alt="Professionals collaborating"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 35vw"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {audienceCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article key={card.title}>
                    <Icon size={40} strokeWidth={1.8} className="text-white" />
                    <h3 className="mt-3 text-2xl font-bold">{card.title}</h3>
                    <p className="mt-2 text-blue-100">{card.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 bg-lightBg py-20">
        <div className="section-wrap">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-textDark md:text-5xl">
              The <span className="text-primary">CAT Framework</span>
            </h3>
            <p className="mt-3 text-lg text-textGray">
              Our Proven Approach to <span className="text-primary">Learning Excellence</span>
            </p>
          </div>

          <div className="relative mt-14">
            <svg
              viewBox="0 0 1200 240"
              className="absolute left-1/2 top-24 hidden h-[220px] w-[94%] -translate-x-1/2 lg:block"
              aria-hidden="true"
            >
              <path
                d="M210 25 C 380 25, 320 120, 490 120 C 660 120, 550 215, 730 215 C 880 215, 850 130, 980 130"
                fill="none"
                stroke="#2563EB"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="210" cy="25" r="7" fill="#2563EB" />
              <circle cx="490" cy="120" r="7" fill="#2563EB" />
              <circle cx="730" cy="215" r="7" fill="#2563EB" />
            </svg>

            <div className="relative grid gap-8 lg:grid-cols-3">
              {circles.map((item) => (
                <div
                  key={item.title}
                  className="mx-auto flex h-[230px] w-[230px] flex-col items-center justify-center rounded-full border-[3px] border-primary bg-white text-center"
                >
                  <p className="text-3xl">{item.icon}</p>
                  <h4 className="mt-2 text-2xl font-bold text-textDark">{item.title}</h4>
                  <p className="mt-2 max-w-[160px] text-sm leading-relaxed text-textGray">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
