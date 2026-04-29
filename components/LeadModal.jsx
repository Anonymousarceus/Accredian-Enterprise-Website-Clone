'use client';

import { useState } from 'react';
import { Loader2, X } from 'lucide-react';

const initialState = {
  fullName: '',
  workEmail: '',
  companyName: '',
  teamSize: '',
  message: ''
};

export default function LeadModal({ open, onClose }) {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setLoading(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Submission failed.');
      }

      setFeedback({ type: 'success', text: data.message });
      setForm(initialState);
    } catch (error) {
      setFeedback({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/45 p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-textDark">Enquire Now</h3>
          <button onClick={onClose} className="rounded-full p-1 text-slate-500 hover:bg-slate-100" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
            placeholder="Full Name"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
          />
          <input
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
            placeholder="Work Email"
            name="workEmail"
            type="email"
            value={form.workEmail}
            onChange={handleChange}
            required
          />
          <input
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
            placeholder="Company Name"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            required
          />
          <select
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
            name="teamSize"
            value={form.teamSize}
            onChange={handleChange}
            required
          >
            <option value="">Team Size</option>
            <option value="1-10">1-10</option>
            <option value="11-50">11-50</option>
            <option value="51-200">51-200</option>
            <option value="201-500">201-500</option>
            <option value="500+">500+</option>
          </select>
          <textarea
            className="h-28 w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
            placeholder="Message (optional)"
            name="message"
            value={form.message}
            onChange={handleChange}
          />

          {feedback ? (
            <p className={`text-sm ${feedback.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
              {feedback.text}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : null}
            {loading ? 'Submitting...' : 'Submit Enquiry'}
          </button>
        </form>
      </div>
    </div>
  );
}
