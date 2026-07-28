import { useState } from 'react';
import { siteContent } from '../content';
import ScrollReveal from './ScrollReveal';

const { resources } = siteContent;

interface Resource {
  icon: string;
  type: string;
  category: string;
  title: string;
  desc: string;
}

interface ModalState {
  open: boolean;
  resource: Resource | null;
}

export default function Resources() {
  const [modal, setModal] = useState<ModalState>({ open: false, resource: null });
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [downloaded, setDownloaded] = useState(false);

  const openModal = (resource: Resource) => {
    setModal({ open: true, resource });
    setEmail('');
    setEmailError('');
    setDownloaded(false);
  };

  const closeModal = () => setModal({ open: false, resource: null });

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setEmailError('Email is required'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailError('Please enter a valid email address'); return; }
    try {
      const existing = JSON.parse(localStorage.getItem('resource_downloads') || '[]');
      existing.push({ email, resource: modal.resource?.title, timestamp: new Date().toISOString() });
      localStorage.setItem('resource_downloads', JSON.stringify(existing));
    } catch { /* ignore */ }
    setDownloaded(true);
  };

  return (
    <section id="resources" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-amber-500 font-semibold text-sm tracking-widest uppercase mb-3">{resources.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{resources.title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">{resources.subtitle}</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.items.map((resource, i) => (
            <ScrollReveal key={resource.title} delay={i * 80}>
              <div className="group h-full p-6 bg-white border border-slate-100 rounded-2xl hover:shadow-xl hover:border-slate-200 transition-all flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 flex items-center justify-center text-2xl bg-slate-50 rounded-xl">{resource.icon}</div>
                  <div className="flex gap-1.5">
                    <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-md">{resource.type}</span>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-xs font-medium rounded-md">{resource.category}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{resource.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-4 flex-1">{resource.desc}</p>
                <button onClick={() => openModal(resource)} className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all self-start">
                  Get Resource
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div className="mt-12 text-center text-sm text-slate-400">{resources.note}</div>
        </ScrollReveal>
      </div>

      {modal.open && modal.resource && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={closeModal}>
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {downloaded ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Download Ready!</h3>
                <p className="text-slate-500 mb-6">Your download link has been sent to <span className="font-medium text-slate-700">{email}</span>.</p>
                <button onClick={closeModal} className="w-full py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-all">Done</button>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 flex items-center justify-center text-2xl bg-slate-50 rounded-xl">{modal.resource.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{modal.resource.title}</h3>
                      <p className="text-xs text-slate-400">{modal.resource.type} · {modal.resource.category}</p>
                    </div>
                  </div>
                  <button onClick={closeModal} className="text-slate-400 hover:text-slate-600 p-1">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-sm text-slate-500 mb-5">Enter your email to get instant access to this resource.</p>
                <form onSubmit={handleDownload}>
                  <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setEmailError(''); }} placeholder="your@email.com"
                    className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all ${emailError ? 'border-red-400' : 'border-slate-200 focus:border-primary'}`} />
                  {emailError && <p className="text-red-500 text-xs mt-1.5">{emailError}</p>}
                  <button type="submit" className="w-full mt-4 py-3 gradient-amber text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Get Download Link
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
