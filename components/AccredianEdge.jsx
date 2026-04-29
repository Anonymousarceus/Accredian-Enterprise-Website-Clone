import {
  BarChart2,
  Brain,
  CreditCard,
  ChevronRight,
  Globe,
  Lightbulb,
  Settings,
  Users
} from 'lucide-react';
import { domainCards } from '../data/mock';

const featureNodes = [
  {
    title: 'Tailored Solutions',
    desc: "Programs customized to your organization's goals",
    side: 'top',
    icon: Lightbulb,
    tint: '#4CB4F5'
  },
  {
    title: 'Expert Guidance',
    desc: 'Learn from industry leaders with real-world success.',
    side: 'bottom',
    icon: Users,
    tint: '#5B8BD8'
  },
  {
    title: 'Innovative Framework',
    desc: 'Proprietary methods for impactful, application-based learning',
    side: 'top',
    icon: Brain,
    tint: '#4F7FD8'
  },
  {
    title: 'Advanced Technology',
    desc: 'State-of-the-art LMS for seamless learning experiences.',
    side: 'bottom',
    icon: BarChart2,
    tint: '#4D73C8'
  },
  {
    title: 'Diverse Offerings',
    desc: 'Courses across industries, skill levels, and emerging fields.',
    side: 'top',
    icon: Settings,
    tint: '#3170C2'
  },
  {
    title: 'Proven Impact',
    desc: 'Trusted by leading organizations for measurable ROI.',
    side: 'bottom',
    icon: Globe,
    tint: '#1F5EA8'
  },
  {
    title: 'Flexible Delivery',
    desc: "Online and offline options tailored to your needs.",
    side: 'top',
    icon: CreditCard,
    tint: '#2B6CC3'
  }
];

const circleTones = ['#4CB4F5', '#5B8BD8', '#4F7FD8', '#4D73C8', '#3170C2', '#1F5EA8', '#2B6CC3'];

function FeatureCallout({ node }) {
  return (
    <div className="relative w-full">
      <div className="flex items-start gap-2">
        <span className="mt-3 h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: node.tint }} />
        <div className="max-w-[220px]">
          <h3 className="text-[19px] font-bold leading-tight text-[#111827]">{node.title}</h3>
          <p className="mt-2 text-[17px] leading-snug text-[#1F2937]">{node.desc}</p>
        </div>
      </div>
    </div>
  );
}

function ConnectorLine({ node, direction }) {
  const isTop = direction === 'down';

  return (
    <div
      className={`absolute left-[24px] hidden w-[2px] lg:block ${isTop ? 'top-[122px] h-[78px]' : 'top-[310px] h-[78px]'}`}
      style={{ backgroundColor: node.tint }}
    >
      <span
        className={`absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full ${isTop ? '-bottom-1.5' : '-top-1.5'}`}
        style={{ backgroundColor: node.tint }}
      />
    </div>
  );
}

function CircleNode({ node, index, isLast }) {
  const Icon = node.icon;
  const bg = circleTones[index];

  return (
    <div className="relative flex h-[132px] w-[132px] items-center justify-center lg:h-[148px] lg:w-[148px]">
      <div className="absolute left-1/2 top-1/2 hidden h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-slate-300/80 lg:block" />
      <div className="relative z-10 flex h-[116px] w-[116px] items-center justify-center rounded-full bg-white shadow-[0_16px_28px_rgba(15,23,42,0.18)] ring-1 ring-slate-300/90 lg:h-[128px] lg:w-[128px]">
        <div
          className="flex h-[96px] w-[96px] items-center justify-center rounded-full text-white shadow-inner lg:h-[106px] lg:w-[106px]"
          style={{ backgroundColor: bg }}
        >
          <Icon size={34} strokeWidth={1.8} />
        </div>
      </div>
      {!isLast ? (
        <div className="absolute right-[-18px] top-1/2 z-20 hidden -translate-y-1/2 lg:block">
          <ChevronRight size={38} className="text-slate-300/95 drop-shadow-[0_1px_0_rgba(255,255,255,0.95)]" strokeWidth={2.2} />
        </div>
      ) : null}
    </div>
  );
}

export default function AccredianEdge() {
  return (
    <section id="accredian-edge" className="section-wrap py-20 md:py-24">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-textDark md:text-5xl">
          The <span className="text-primary">Accredian Edge</span>
        </h2>
        <p className="mt-3 text-lg text-textGray">
          <span className="text-primary">Key Aspects of</span> Our Strategic Training
        </p>
      </div>

      <div className="mt-16 hidden lg:block">
        <div className="relative mx-auto max-w-[1360px]">
          <div className="grid grid-cols-7 gap-2 xl:gap-4">
            {featureNodes.map((node, index) => (
              <div key={node.title} className="relative h-[500px]">
                {node.side === 'top' ? (
                  <div className="absolute left-0 right-0 top-0">
                    <FeatureCallout node={node} />
                  </div>
                ) : null}

                {node.side === 'top' ? <ConnectorLine node={node} direction="down" /> : <ConnectorLine node={node} direction="up" />}

                <div className="absolute left-1/2 top-[190px] -translate-x-1/2">
                  <CircleNode node={node} index={index} isLast={index === featureNodes.length - 1} />
                </div>

                {node.side === 'bottom' ? (
                  <div className="absolute bottom-0 left-0 right-0">
                    <FeatureCallout node={node} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-12 space-y-6 lg:hidden">
        {featureNodes.map((node, index) => (
          <div key={node.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full text-white" style={{ backgroundColor: node.tint }}>
                <node.icon size={22} strokeWidth={1.8} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-textDark">{node.title}</h3>
                <p className="text-sm text-textGray">{node.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 text-center">
        <h3 className="text-4xl font-bold text-textDark md:text-5xl">
          Our <span className="text-primary">Domain Expertise</span>
        </h3>
        <p className="mt-3 text-lg text-textGray">
          <span className="text-primary">Specialized Programs</span> Designed to Fuel Innovation
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-[920px] grid-cols-1 justify-items-center gap-6 md:grid-cols-2 lg:grid-cols-3">
        {domainCards.map((item, idx) => {
          const Icon = {
            Lightbulb,
            Brain,
            Users,
            BarChart2,
            Settings,
            Globe,
            CreditCard
          }[item.icon];
          const singleLast = idx === domainCards.length - 1;

          return (
            <div
              key={item.title}
              className={`w-full max-w-[280px] rounded-xl border border-slate-200 bg-white p-8 text-center transition hover:-translate-y-1 hover:shadow-soft ${
                singleLast ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <Icon size={44} className="mx-auto text-primary" strokeWidth={1.8} />
              <h4 className="mt-5 text-xl font-bold text-textDark">{item.title}</h4>
            </div>
          );
        })}
      </div>
    </section>
  );
}
