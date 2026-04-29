import { Headset } from 'lucide-react';

export default function CTA() {
  return (
    <section className="section-wrap py-10">
      <div className="blue-rings flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-7 text-white md:flex-row md:items-center md:p-10">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-white/20 p-3">
            <Headset size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-bold md:text-3xl">Want to Learn More About Our Training Solutions?</h3>
            <p className="mt-2 text-blue-100">Get Expert Guidance for Your Team&apos;s Success!</p>
          </div>
        </div>

        <button className="rounded-lg border border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-primary">
          Contact Us &gt;
        </button>
      </div>
    </section>
  );
}
