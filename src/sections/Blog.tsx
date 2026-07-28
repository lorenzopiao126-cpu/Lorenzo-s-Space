import { useState, useMemo } from 'react';
import { siteContent } from '../content';
import ScrollReveal from './ScrollReveal';

const { blog } = siteContent;

const tagColors: Record<string, string> = {
  B2B: 'bg-blue-100 text-blue-700',
  Strategy: 'bg-purple-100 text-purple-700',
  Growth: 'bg-green-100 text-green-700',
  AI: 'bg-amber-100 text-amber-700',
  Research: 'bg-cyan-100 text-cyan-700',
  Outreach: 'bg-rose-100 text-rose-700',
};

export default function Blog() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const allTags = useMemo(() => ['All', ...Array.from(new Set(blog.posts.map((p) => p.tag)))], []);
  const filteredPosts = useMemo(() => {
    return blog.posts.filter((post) => {
      const matchesTag = activeFilter === 'All' || post.tag === activeFilter;
      const matchesSearch = searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTag && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section id="blog" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-amber-500 font-semibold text-sm tracking-widest uppercase mb-3">{blog.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{blog.title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">{blog.subtitle}</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveFilter(tag)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    activeFilter === tag
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-primary hover:text-primary'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-full focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
              />
            </div>
          </div>
        </ScrollReveal>

        <div className="mb-6 text-sm text-slate-400">
          {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'}
          {activeFilter !== 'All' && ` in ${activeFilter}`}
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, i) => (
              <ScrollReveal key={post.title} delay={i * 80}>
                <article className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:border-slate-200 transition-all cursor-pointer h-full">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${tagColors[post.tag] || 'bg-slate-100 text-slate-700'}`}>
                        {post.tag}
                      </span>
                      <span className="text-xs text-slate-400">{post.date} · {post.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">{post.excerpt}</p>
                    <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Read more
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-slate-400 text-lg">No articles found. Try a different filter or search.</p>
            <button
              onClick={() => { setActiveFilter('All'); setSearchQuery(''); }}
              className="mt-4 px-6 py-2 text-sm font-medium text-primary border border-primary rounded-full hover:bg-primary hover:text-white transition-all"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
