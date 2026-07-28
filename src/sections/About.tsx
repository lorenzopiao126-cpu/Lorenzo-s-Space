import { siteContent } from '../content';
import { useScrollAnimation, useAnimatedCounter } from '../hooks/useScrollAnimation';
import ScrollReveal from './ScrollReveal';

const { about } = siteContent;

function AnimatedStat({ number, suffix, label, icon }: { number: number; suffix: string; label: string; icon: string }) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 });
  const count = useAnimatedCounter(number, 2000, isVisible);

  return (
    <div ref={ref} className="text-center p-6 rounded-2xl gradient-card border border-slate-100 hover:shadow-lg transition-shadow">
      <span className="text-3xl mb-2 block">{icon}</span>
      <div className="text-3xl font-bold text-primary mb-1">{count}{suffix}</div>
      <div className="text-sm text-slate-500">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-amber-500 font-semibold text-sm tracking-widest uppercase mb-3">{about.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{about.title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">{about.subtitle}</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {about.stats.map((h, i) => (
            <ScrollReveal key={h.label} delay={i * 100}>
              <AnimatedStat {...h} />
            </ScrollReveal>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <ScrollReveal>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">{about.storyTitle}</h3>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                {about.story.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">{about.expertiseTitle}</h3>
              <div className="space-y-4">
                {about.expertise.map((item) => (
                  <div key={item.area} className="p-5 rounded-xl gradient-card border border-slate-100 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default">
                    <h4 className="font-semibold text-slate-900 mb-1">{item.area}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
