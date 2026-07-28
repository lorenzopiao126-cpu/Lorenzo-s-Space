import { siteContent } from '../content';

const { footer, brand } = siteContent;
const footerLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Blog', id: 'blog' },
  { label: 'Company Analysis', id: 'company-analysis' },
  { label: 'Market Research', id: 'market-research' },
  { label: 'AI for BD', id: 'ai-for-bd' },
  { label: 'Resources', id: 'resources' },
  { label: 'Contact', id: 'contact' },
];

interface FooterProps {
  onNavigate: (id: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <button onClick={() => onNavigate('home')} className="text-2xl font-bold text-white mb-4">
              {brand.name}<span className="text-amber-500">.</span>
            </button>
            <p className="text-sm leading-relaxed max-w-xs">{footer.about}</p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigate</h4>
            <div className="grid grid-cols-2 gap-3">
              {footerLinks.map((link) => (
                <button key={link.id} onClick={() => onNavigate(link.id)} className="text-sm text-left hover:text-amber-400 transition-colors">
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex flex-wrap gap-3">
              {footer.social.map((s) => (
                <span key={s} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 hover:text-white transition-all cursor-pointer">{s}</span>
              ))}
            </div>
            <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl">
              <p className="text-xs text-slate-500 mb-2">{footer.newsletterTitle}</p>
              <p className="text-sm text-white mb-3">{footer.newsletterDesc}</p>
              <div className="flex gap-2">
                <input type="email" placeholder={footer.newsletterPlaceholder} className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50" />
                <button className="px-4 py-2 gradient-amber text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all">{footer.newsletterButton}</button>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">{footer.copyright}</p>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="w-2 h-2 bg-green-400 rounded-full" />
            Available for new opportunities
          </div>
        </div>
      </div>
    </footer>
  );
}
