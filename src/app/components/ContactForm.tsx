"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "product", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setForm({ name: "", email: "", subject: "product", message: "" });
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-6 md:p-8 shadow-xl">
      {submitted ? (
        <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8">
          <div className="h-12 w-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-xl font-bold">
            ✓
          </div>
          <h3 className="text-lg font-bold text-white">Message Sent!</h3>
          <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
            Thank you for reaching out. Your request has been logged and our support team will respond shortly.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500"
                placeholder="Your Name"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500"
                placeholder="you@domain.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="subject" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">
              Inquiry Department
            </label>
            <select
              id="subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500"
            >
              <option value="product">Product Support</option>
              <option value="billing">Billing Inquiry</option>
              <option value="abuse">Report Policy Abuse</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 resize-none"
              placeholder="Describe your request..."
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex h-11 items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-lg hover:bg-indigo-500 transition-all active:scale-98"
          >
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}
