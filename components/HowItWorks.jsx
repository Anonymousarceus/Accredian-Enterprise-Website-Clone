import { BarChart3, MonitorPlay, Presentation } from 'lucide-react';

const steps = [
  {
    number: 1,
    icon: BarChart3,
    title: 'Skill Gap Analysis',
    desc: 'Assess team skill gaps and developmental needs.'
  },
  {
    number: 2,
    icon: Presentation,
    title: 'Customized Training Plan',
    desc: 'Create a tailored roadmap addressing organizational goals.'
  },
  {
    number: 3,
    icon: MonitorPlay,
    title: 'Flexible Program Delivery',
    desc: 'Deliver adaptable programs aligned with industry and organizational needs.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-wrap py-20">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-textDark md:text-5xl">
          How We <span className="text-primary">Deliver Results</span> That Matter?
        </h2>
        <p className="mt-3 text-lg text-textGray">
          A Structured Three-Step Approach to <span className="text-primary">Skill Development</span>
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <article key={step.number} className="relative rounded-xl border border-slate-200 bg-[#F8FAFF] p-6 pl-7">
              <span className="absolute left-6 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-primary text-sm font-semibold text-primary">
                {step.number}
              </span>
              <span className="absolute bottom-0 left-0 top-0 w-1 rounded-l-xl bg-primary" />

              <div className="mt-8 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white">
                <Icon size={36} strokeWidth={1.8} />
              </div>

              <h3 className="mt-6 text-2xl font-bold text-textDark">{step.title}</h3>
              <p className="mt-3 text-textGray">{step.desc}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
