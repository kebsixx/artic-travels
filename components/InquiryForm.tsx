'use client';

import { useState } from 'react';
import { submitInquiry } from '@/app/actions';
import type { Resort, ActionResponse } from '@/types';
import { mockResorts } from '@/lib/mockData';

interface InquiryFormProps {
  resorts: Resort[];
}

export default function InquiryForm({ resorts }: InquiryFormProps) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ActionResponse | null>(null);

  const displayResorts = resorts.length > 0 ? resorts : mockResorts;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const formData = new FormData(e.currentTarget);
    const response = await submitInquiry(formData);
    
    setResult(response);
    setLoading(false);

    if (response.success) {
      (e.target as HTMLFormElement).reset();
    }
  }

  return (
    <section id="book" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-sans uppercase text-xs md:text-sm font-semibold tracking-[0.2em] text-[#111625]">
            Contact Us
          </span>
          <h2 className="font-serif font-light text-4xl md:text-5xl text-[#111625] mt-4 tracking-tight">
            Book Your Adventure
          </h2>
          <p className="font-sans font-light text-base text-[#5A6275] mt-4 leading-relaxed max-w-xl mx-auto">
            Fill out the form below and our team will get back to you within 24 hours.
          </p>
        </div>

        {result && (
          <div
            className={`mb-8 p-4 rounded-sm ${
              result.success
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}
          >
            <p className={`font-sans text-sm ${result.success ? 'text-green-700' : 'text-red-700'}`}>
              {result.message}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="full_name" className="block font-sans text-xs uppercase tracking-widest text-[#5A6275] mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="full_name"
              name="full_name"
              required
              className="w-full px-4 py-3 font-sans font-light text-[#111625] bg-[#F5F3EF] border border-[#E5E2DC] rounded-sm focus:outline-none focus:border-[#111625] transition-colors"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-sans text-xs uppercase tracking-widest text-[#5A6275] mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-3 font-sans font-light text-[#111625] bg-[#F5F3EF] border border-[#E5E2DC] rounded-sm focus:outline-none focus:border-[#111625] transition-colors"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block font-sans text-xs uppercase tracking-widest text-[#5A6275] mb-2">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="w-full px-4 py-3 font-sans font-light text-[#111625] bg-[#F5F3EF] border border-[#E5E2DC] rounded-sm focus:outline-none focus:border-[#111625] transition-colors"
              placeholder="+1 (555) 000-0000"
            />
          </div>

          <div>
            <label htmlFor="interested_resort_id" className="block font-sans text-xs uppercase tracking-widest text-[#5A6275] mb-2">
              Interested Resort
            </label>
            <select
              id="interested_resort_id"
              name="interested_resort_id"
              className="w-full px-4 py-3 font-sans font-light text-[#111625] bg-[#F5F3EF] border border-[#E5E2DC] rounded-sm focus:outline-none focus:border-[#111625] transition-colors"
            >
              <option value="">Select a resort (optional)</option>
              {displayResorts.map((resort) => (
                <option key={resort.id} value={resort.id}>
                  {resort.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block font-sans text-xs uppercase tracking-widest text-[#5A6275] mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="w-full px-4 py-3 font-sans font-light text-[#111625] bg-[#F5F3EF] border border-[#E5E2DC] rounded-sm focus:outline-none focus:border-[#111625] transition-colors resize-none"
              placeholder="Tell us about your trip preferences..."
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1A4F95] hover:bg-[#12396E] disabled:bg-[#5A6275] text-white font-sans text-xs uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-300"
          >
            {loading ? 'Sending...' : 'Book Here'}
          </button>
        </form>
      </div>
    </section>
  );
}