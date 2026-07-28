import { siteContent } from '../content';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';

const { marketResearch } = siteContent;

export default function MarketResearch() {
  return (
    <section id="market-research" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={marketResearch.eyebrow} title={marketResearch.title} description={marketResearch.subtitle} />

        <div className="grid md:grid-cols-2 gap-6">
          {marketResearch.reports.map((r, i) => (
            <ScrollReveal key={r.title} delay={i * 80}>
              <div className="group bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl hover:border-slate-200 transition-all h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 flex items-center justify-center text-3xl bg-slate-50 rounded-xl">{r.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">{r.title}</h3>
                      <div className="flex gap-2 mt-1">
                        <span className="text-xs text-slate-400">{r.region}</span>
                        <span className="text-slate-300">·</span>
                        <span className="text-xs text-slate-400">{r.category}</span>
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 bg-green-50 text-green-600 text-sm font-bold rounded-lg whitespace-nowrap">{r.growth}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{r.keyFinding}</p>
                <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Full report available</span>
                  <button className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                    Download
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                    </svg>
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
