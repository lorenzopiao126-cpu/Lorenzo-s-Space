import { siteContent } from '../content';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';

const { companyAnalysis } = siteContent;

const ratingColors: Record<string, string> = {
  'A+': 'bg-green-100 text-green-700',
  'A': 'bg-blue-100 text-blue-700',
  'B+': 'bg-amber-100 text-amber-700',
};

export default function CompanyAnalysis() {
  return (
    <section id="company-analysis" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={companyAnalysis.eyebrow} title={companyAnalysis.title} description={companyAnalysis.subtitle} />

        <div className="grid lg:grid-cols-3 gap-6">
          {companyAnalysis.analyses.map((a, i) => (
            <ScrollReveal key={a.company} delay={i * 100}>
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all h-full">
                <div className="p-6 border-b border-slate-100">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{a.company}</h3>
                      <p className="text-sm text-slate-500 mt-1">{a.sector} · {a.region}</p>
                    </div>
                    <span className={`px-3 py-1.5 text-sm font-bold rounded-lg ${ratingColors[a.rating]}`}>{a.rating}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{a.summary}</p>
                </div>
                <div className="p-6 grid grid-cols-3 gap-4">
                  {a.metrics.map((m) => (
                    <div key={m.label} className="text-center">
                      <div className="text-lg font-bold text-primary">{m.value}</div>
                      <div className="text-xs text-slate-400 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <div className="mt-12 p-8 rounded-2xl gradient-card border border-slate-100">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{companyAnalysis.ctaTitle}</h3>
                <p className="text-slate-500">{companyAnalysis.ctaDesc}</p>
              </div>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-all whitespace-nowrap">
                {companyAnalysis.ctaButton}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
