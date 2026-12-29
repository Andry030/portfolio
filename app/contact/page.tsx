'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { PERSON } from '@/lib/data';
import SectionTitle from '@/components/SectionTitle';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honey) return;
    if (form.name.trim().length < 2) {
      setStatus('error');
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setStatus('error');
      setErrorMsg('Please write a message of at least 10 characters.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          subject: form.subject.trim() || `Portfolio message from ${form.name.trim()}`,
        }),
      });
      if (res.ok) {
        setStatus('ok');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setStatus('error');
        setErrorMsg(
          data.error ||
            `Server email is not configured yet. Please reach out directly at ${PERSON.email}.`
        );
      }
    } catch {
      setStatus('error');
      setErrorMsg(`Network error. Please email me directly at ${PERSON.email}.`);
    }
  };

  return (
    <>
      <main className="flex-1 page-container w-full pt-28 pb-20">
        <SectionTitle
          prefix="contact"
          suffix=".me()"
          subtitle="Open to internships, full-stack collaborations, and interesting technical problems. Usually replies within 24–48 hours."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Quick contact channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="terminal-card p-6 space-y-4">
              <p className="font-mono text-xs text-muted">$ cat direct_channels.md</p>

              <a
                href={PERSON.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-btn flex items-center justify-center gap-2 w-full min-h-[46px] px-5 text-sm"
              >
                <FaWhatsapp size={18} aria-hidden={true} />
                <span>WhatsApp()</span>
              </a>

              <a
                href={`mailto:${PERSON.email}`}
                className="secondary-btn flex items-center justify-center gap-2 w-full min-h-[46px] px-5 text-sm shadow-token"
              >
                <Mail size={18} aria-hidden={true} />
                <span>Mail()</span>
              </a>

              <a
                href={`tel:${PERSON.phoneRaw}`}
                className="secondary-btn flex items-center justify-center gap-2 w-full min-h-[46px] px-5 text-sm shadow-token"
              >
                <Phone size={18} aria-hidden={true} />
                <span>call(&apos;{PERSON.phoneRaw}&apos;)</span>
              </a>
            </div>

            <div className="surface-card p-6 space-y-3 text-sm text-muted">
              <div className="flex items-center gap-3">
                <MapPin size={18} aria-hidden={true} className="text-accent shrink-0" />
                <span>{PERSON.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} aria-hidden={true} className="text-accent shrink-0" />
                <span className="break-all">{PERSON.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} aria-hidden={true} className="text-accent shrink-0" />
                <span>{PERSON.phoneDisplay}</span>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-mono font-semibold text-text" style={{ fontSize: 'var(--fs-h3)' }}>
                Send a message
              </h2>

              {status === 'ok' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-4 rounded-card bg-surface-2 border border-highlight text-text text-sm"
                >
                  <CheckCircle2 size={18} aria-hidden={true} className="text-accent-2 shrink-0 mt-0.5" />
                  <span>Message sent successfully! I will get back to you soon.</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-4 rounded-card bg-surface-2 border border-accent text-text text-sm"
                >
                  <AlertCircle size={18} aria-hidden={true} className="text-link shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="hidden" aria-hidden="true">
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block font-mono text-xs font-semibold text-muted mb-1.5">
                    Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    className="surface-input w-full min-h-[44px] px-4"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-xs font-semibold text-muted mb-1.5">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="surface-input w-full min-h-[44px] px-4"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block font-mono text-xs font-semibold text-muted mb-1.5">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship, freelance project, collaboration..."
                  className="surface-input w-full min-h-[44px] px-4"
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-xs font-semibold text-muted mb-1.5">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or idea..."
                  className="surface-input w-full p-4 resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="accent-btn btn-shine w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 text-sm disabled:opacity-60"
              >
                <Send size={18} aria-hidden={true} />
                <span>{status === 'sending' ? 'Sending...' : 'send.message()'}</span>
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
