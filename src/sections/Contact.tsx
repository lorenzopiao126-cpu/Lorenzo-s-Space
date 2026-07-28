import { useState } from 'react';
import { siteContent } from '../content';
import ScrollReveal from './ScrollReveal';

const { contact } = siteContent;

interface FormData {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', company: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.subject) newErrors.subject = 'Please select a subject';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 10) newErrors.message = 'Message should be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    try {
      const existing = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
      existing.push({ ...formData, timestamp: new Date().toISOString() });
      localStorage.setItem('contact_submissions', JSON.stringify(existing));
    } catch { /* ignore */ }
    setSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', company: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 6000);
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full px-4 py-3 bg-white border rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all ${errors[field] ? 'border-red-400 focus:border-red-400' : 'border-slate-200 focus:border-primary'}`;

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-amber-500 font-semibold text-sm tracking-widest uppercase mb-3">{contact.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{contact.title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">{contact.subtitle}</p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8">
          <ScrollReveal className="lg:col-span-2">
            <div className="space-y-4">
              {contact.info.map((info) => (
                <div key={info.label} className={`flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-100 transition-all ${info.href ? 'hover:shadow-md hover:border-slate-200 cursor-pointer' : ''}`}
                  onClick={() => info.href && window.open(info.href, '_blank')}>
                  <div className="w-12 h-12 flex items-center justify-center text-2xl bg-slate-50 rounded-xl">{info.icon}</div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wide">{info.label}</div>
                    <div className="text-slate-900 font-medium">{info.value}</div>
                  </div>
                  {info.href && (
                    <svg className="w-4 h-4 text-slate-300 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  )}
                </div>
              ))}
              <div className="p-5 gradient-hero rounded-2xl text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">{contact.availabilityTitle}</span>
                </div>
                <p className="text-white/70 text-sm">{contact.availabilityDesc}</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200} className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{contact.successTitle}</h3>
                  <p className="text-slate-500 max-w-md">{contact.successMsg}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Name <span className="text-red-500">*</span></label>
                      <input type="text" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} placeholder="John Doe" className={inputClass('name')} />
                      {errors.name && <p className="text-red-500 text-xs mt-1.5">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Email <span className="text-red-500">*</span></label>
                      <input type="email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="john@company.com" className={inputClass('email')} />
                      {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Company <span className="text-slate-400 text-xs">(optional)</span></label>
                      <input type="text" value={formData.company} onChange={(e) => handleChange('company', e.target.value)} placeholder="Your company" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Subject <span className="text-red-500">*</span></label>
                      <select value={formData.subject} onChange={(e) => handleChange('subject', e.target.value)} className={inputClass('subject')}>
                        <option value="">Select a topic...</option>
                        {contact.subjects.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.subject && <p className="text-red-500 text-xs mt-1.5">{errors.subject}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Message <span className="text-red-500">*</span></label>
                    <textarea value={formData.message} onChange={(e) => handleChange('message', e.target.value)} rows={5} placeholder="Tell me about your project, goals, or how I can help..." className={inputClass('message') + ' resize-none'} />
                    {errors.message && <p className="text-red-500 text-xs mt-1.5">{errors.message}</p>}
                    <div className="text-right text-xs text-slate-400 mt-1">{formData.message.length} characters</div>
                  </div>
                  <button type="submit" disabled={submitting}
                    className="w-full py-4 gradient-amber text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2">
                    {submitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        {contact.submitButton}
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
