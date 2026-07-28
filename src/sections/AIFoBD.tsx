import { siteContent } from '../content';

const { aiForBD } = siteContent;

export default function AIFoBD() {
  return (
    <section id="ai-for-bd" className="relative py-24 gradient-hero overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-amber-400 font-semibold text-sm tracking-widest uppercase mb-3">{aiForBD.eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{aiForBD.title}</h2>
          <p className="text-white/60 text-lg">{aiForBD.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiForBD.tools.map((tool) => (
            <div key={tool.name} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all">
              <div className="w-12 h-12 flex items-center justify-center text-2xl bg-white/10 rounded-xl mb-4">{tool.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{tool.name}</h3>
              <p className="text-sm text-white/60 leading-relaxed mb-4">{tool.desc}</p>
              <div className="flex flex-wrap gap-2">
                {tool.tags.map((t) => (
                  <span key={t} className="px-2.5 py-1 bg-amber-500/15 text-amber-300 text-xs font-medium rounded-md">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/40 text-sm mb-4">{aiForBD.ctaText}</p>
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 gradient-amber text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-amber-500/25 transition-all transform hover:-translate-y-0.5">
            {aiForBD.ctaButton}
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
