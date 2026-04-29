import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer({ onEnquire }) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="section-wrap py-14">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <p className="text-3xl font-bold text-primary">accredian</p>
            <p className="text-xs text-slate-500">credentials that matter</p>
            <div className="mt-5 flex items-center gap-4 text-slate-700">
              <Facebook size={22} />
              <Linkedin size={22} />
              <Twitter size={22} />
              <Instagram size={22} />
              <Youtube size={22} />
            </div>
          </div>

          <div className="md:justify-self-end">
            <button
              onClick={onEnquire}
              className="rounded-lg bg-primary px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Enquire Now
            </button>
            <p className="mt-2 text-sm text-slate-500">Speak with our Advisor</p>
          </div>
        </div>

        <div className="my-10 h-px bg-slate-200" />

        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h4 className="text-lg font-bold text-textDark">Accredian</h4>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li>
                <a href="#" className="hover:underline">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Why Accredian
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-textDark">Contact Us</h4>
            <p className="mt-4 text-slate-600">
              Email us:{' '}
              <a className="text-primary hover:underline" href="mailto:enterprise@accredian.com">
                enterprise@accredian.com
              </a>
            </p>
            <p className="mt-3 max-w-md text-slate-600">
              Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana
            </p>
          </div>
        </div>

        <div className="my-10 h-px bg-slate-200" />

        <p className="text-center text-sm text-slate-500">
          © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
