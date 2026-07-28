// ============================================================================
//  Lorenzo 个人网站 - 内容配置文件
//  ============================================================================
//  说明：这个文件包含了网站的所有文字内容。
//  你只需要修改下面的内容，然后重新构建部署即可更新网站。
//
//  修改步骤：
//    1. 直接编辑下面的文字
//    2. 在 WorkBuddy 中告诉我"重新构建部署"
//    3. 或者自己运行: npm run build 然后部署 dist/ 文件夹
//
//  规则：
//    - 文字用引号包起来，比如 "你好" 或 'Hello'
//    - 数字不需要引号，比如 8 或 30
//    - 每个条目用逗号分隔
//    - 不要删除或修改字段名（冒号左边的词）
// ============================================================================

export const siteContent = {

  // ──────────────────────────────────────────────
  //  1. 导航栏 & 品牌信息
  // ──────────────────────────────────────────────
  brand: {
    name: "Lorenzo Piao",              // 你的名字（显示在导航栏左上角）
    tagline: "International Business Development · Market Intelligence · AI",  // 副标题
  },

  // ──────────────────────────────────────────────
  //  2. 首页 Hero 区域
  // ──────────────────────────────────────────────
  hero: {
    greeting: "Helping Businesses Grow Beyond Borders",     // 问候语上方的小字
    name: "Lorenzo Piao",              // 大标题中的名字
    tagline: "Helping companies discover new markets, build strategic partnerships, and accelerate international growth through market intelligence and AI.",
    available: true,              // 是否显示"Available for new opportunities"状态
    availableText: "Open to Consulting & Partnerships",
    skills: [
      { label: "International Business Development", icon: "🌍" },
      { label: "Distributor & Partner Development", icon: "🤝" },
      { label: "Market Intelligence", icon: "📊" },
      { label: "Go-to-Market Strategy", icon: "🚀" },
      { label: "AI for Business Growth", icon: "🤖" },
    ],
    primaryButton: "Work With Me",   // 主按钮文字
    secondaryButton: "How I Work",    // 次按钮文字
  },

  // ──────────────────────────────────────────────
  //  3. About 关于我
  // ──────────────────────────────────────────────
  about: {
    eyebrow: "About Me",
    title: "International Business Development Specialist",
    subtitle: "Helping companies discover opportunities, build partnerships, and grow across international markets.",
    stats: [
      { number: 01,  suffix: "", label: "International Business Development", icon: "🌍" },
      { number: 02, suffix: "", label: "Market Intelligence",            icon: "📊" },
      { number: 03, suffix: "", label: "Cross-Cultural Communication",           icon: "🤝" },
      { number: 04, suffix: "", label: "AI-Powered Workflows",                 icon: "📋" },
    ],
    storyTitle: "My Journey",
    story: [
      "I didn't begin my career in business—I began by studying people, languages, and cultures. Living in Italy gave me more than language skills; it taught me how trust is built across cultures and how communication shapes every successful partnership.",
      "Today, I work in international business development, helping companies identify opportunities, understand markets, and build long-term partnerships. My experience in the MedTech industry has strengthened my ability to analyze companies, research markets, and connect businesses across borders.",
      "I'm passionate about combining business development with artificial intelligence. Every day, I explore how AI can improve market research, competitor analysis, partner discovery, and productivity—building smarter systems that help businesses grow internationally.",
    ],
    expertiseTitle: "Core Expertise",
    expertise: [
      { area: "International Business Development", desc: "Developing international partnerships and identifying growth opportunities across global markets." },
      { area: "Market Intelligence", desc: "Researching industries, competitors, and target companies to support better business decisions." },
      { area: "Distributor & Partner Development", desc: "Finding, evaluating, and building long-term relationships with distributors and strategic partners." },
      { area: "AI for Business Development", desc: "Applying AI tools to automate research, improve productivity, and enhance business development workflows." },
    ],
  },

  // ──────────────────────────────────────────────
  //  4. Blog 博客
  // ──────────────────────────────────────────────
  blog: {
    eyebrow: "Blog",
    title: "Insights on Global Business Development",
    subtitle: "Thoughts, research, and practical frameworks on international business development, market intelligence, AI, and global market expansion.",
    posts: [
      {
        title: "How I Research International Markets Before Contacting Any Customer",
        category: "Market Intelligence",
        date: "Coming Soon",
        readTime: "8 min",
        excerpt: "The exact framework I use to understand a new market, identify opportunities, analyze competitors, and prioritize target companies before starting business development.",
        tag: "Research",
      },
      {
        title: "Finding the Right Distributor: My Evaluation Framework",
        category: "Business Development",
        date: "Coming Soon",
        readTime: "10 min",
        excerpt: "Not every distributor is a good partner. Here's the checklist I use to evaluate potential distributors before making first contact.",
        tag: "Partners",
      },
      {
        title: "How AI Changed My Business Development Workflow",
        category: "AI for BD",
        date: "Coming Soon",
        readTime: "7 min",
        excerpt: "How I combine ChatGPT, automation, and structured research to save hours every day while improving the quality of business development.",
        tag: "AI",
      },
      {
        title: "Inside the European MedTech Market",
        category: "MedTech",
        date: "Coming Soon",
        readTime: "12 min",
        excerpt: "Lessons from researching medical device companies, distributors, and healthcare markets across Europe.",
        tag: "MedTech",
      },
      {
        title: "What Makes a Great Company Analysis?",
        category: "Company Analysis",
        date: "Coming Soon",
        readTime: "9 min",
        excerpt: "A practical guide to analyzing target companies, understanding their strengths, and identifying business opportunities.",
        tag: "Analysis",
      },
      {
        title: "Why Most International Expansion Fails Before It Starts",
        category: "Strategy",
        date: "Coming Soon",
        readTime: "11 min",
        excerpt: "International expansion isn't just about finding customers. It starts with understanding markets, building trust, and choosing the right partners.",
        tag: "Strategy",
      },
    ],
  },

  // ──────────────────────────────────────────────
  //  5. Company Analysis 公司分析
  // ──────────────────────────────────────────────
  companyAnalysis: {
    eyebrow: "Company Analysis",
    title: "Deep-Dive Company Profiles",
    subtitle: "Systematic analysis of target companies — financial health, competitive positioning, and partnership potential.",
    analyses: [
      {
        company: "Tech Hardware Co.",
        sector: "Consumer Electronics",
        region: "North America",
        rating: "A",
        summary: "Strong supply chain resilience with growing market share in smart home category. Key risk: semiconductor dependency.",
        metrics: [
          { label: "Revenue Growth", value: "+18.5%" },
          { label: "Market Share", value: "12.3%" },
          { label: "Export Coverage", value: "24 countries" },
        ],
      },
      {
        company: "GreenEnergy Systems",
        sector: "Renewable Energy",
        region: "Europe",
        rating: "A+",
        summary: "Accelerating expansion in EU markets with strong policy tailwinds. Differentiated through proprietary storage technology.",
        metrics: [
          { label: "Revenue Growth", value: "+32.1%" },
          { label: "Market Share", value: "8.7%" },
          { label: "Export Coverage", value: "18 countries" },
        ],
      },
      {
        company: "PrecisionTools Mfg.",
        sector: "Industrial Equipment",
        region: "Asia-Pacific",
        rating: "B+",
        summary: "Solid manufacturing base with cost advantages. Opportunity in upgrading to Industry 4.0 standards for premium markets.",
        metrics: [
          { label: "Revenue Growth", value: "+9.2%" },
          { label: "Market Share", value: "6.1%" },
          { label: "Export Coverage", value: "15 countries" },
        ],
      },
    ],
    ctaTitle: "Need a Custom Company Analysis?",
    ctaDesc: "Get a tailored deep-dive report on any target company or market segment.",
    ctaButton: "Request Analysis",
  },

  // ──────────────────────────────────────────────
  //  6. Market Research 市场研究
  // ──────────────────────────────────────────────
  marketResearch: {
    eyebrow: "Market Research",
    title: "Global Market Intelligence",
    subtitle: "Data-driven research on emerging markets, industry trends, and cross-border opportunities — distilled into actionable insights.",
    reports: [
      { title: "APAC Tech Exports 2026", region: "Asia-Pacific", category: "Technology", keyFinding: "ASEAN tech imports projected to grow 14% YoY, driven by digital infrastructure investments.", growth: "+14%", icon: "📱" },
      { title: "EU Green Transition Market", region: "Europe", category: "Renewable Energy", keyFinding: "EU Green Deal creating $200B+ opportunities for Asian manufacturers in solar and storage.", growth: "+28%", icon: "🌱" },
      { title: "LATAM Consumer Electronics", region: "Latin America", category: "Consumer Goods", keyFinding: "Brazil and Mexico leading a 9% CAGR in mid-range consumer electronics demand.", growth: "+9%", icon: "🛒" },
      { title: "Middle East Smart Cities", region: "MENA", category: "IoT & Infrastructure", keyFinding: "GCC smart city initiatives opening $50B+ procurement windows through 2030.", growth: "+22%", icon: "🏙️" },
    ],
  },

  // ──────────────────────────────────────────────
  //  7. AI for BD
  // ──────────────────────────────────────────────
  aiForBD: {
    eyebrow: "AI for BD",
    title: "AI-Powered Business Development",
    subtitle: "How I leverage artificial intelligence to supercharge every stage of the business development lifecycle.",
    tools: [
      { name: "AI Lead Enrichment", icon: "🎯", desc: "Automatically research and enrich prospect profiles using AI-powered web scraping and data aggregation.", tags: ["Research", "Automation"] },
      { name: "Intelligent Outreach", icon: "✉️", desc: "Generate personalized cold outreach messages at scale, tailored to each prospect's industry and role.", tags: ["Email", "Personalization"] },
      { name: "Market Intelligence Bot", icon: "🤖", desc: "Real-time monitoring of target markets, competitors, and industry signals — summarized in your inbox daily.", tags: ["Monitoring", "Alerts"] },
      { name: "Proposal Generator", icon: "📄", desc: "AI-assisted proposal and pitch deck generation with industry-specific templates and data visualization.", tags: ["Documents", "Templates"] },
      { name: "Competitor Radar", icon: "📡", desc: "Track competitor pricing, product launches, and strategic moves across global markets automatically.", tags: ["Competitive", "Tracking"] },
      { name: "CRM AI Co-Pilot", icon: "🧠", desc: "Natural language CRM queries, deal-stage predictions, and automated follow-up reminders powered by AI.", tags: ["CRM", "Workflow"] },
    ],
    ctaText: "Want to learn how to integrate AI into your BD workflow?",
    ctaButton: "Book a Strategy Session",
  },

  // ──────────────────────────────────────────────
  //  8. Resources 资源
  // ──────────────────────────────────────────────
  resources: {
    eyebrow: "Resources",
    title: "Free Tools & Templates",
    subtitle: "A growing library of practical resources to help you scale your international business development efforts.",
    items: [
      { icon: "📧", type: "PDF", category: "Template", title: "B2B Cold Outreach Email Templates", desc: "15 proven email templates for different industries and stages of the sales funnel." },
      { icon: "✅", type: "PDF", category: "Guide", title: "International Market Entry Checklist", desc: "A comprehensive 50-point checklist for entering a new international market." },
      { icon: "🤖", type: "Notion", category: "Tool", title: "AI Prompt Library for BD Professionals", desc: "100+ curated AI prompts for market research, lead gen, and competitive analysis." },
      { icon: "📊", type: "Excel", category: "Spreadsheet", title: "Deal Pipeline Tracker Template", desc: "A clean, powerful spreadsheet template for tracking your B2B pipeline end-to-end." },
      { icon: "🤝", type: "PDF", category: "Playbook", title: "Cross-Border Partnership Playbook", desc: "Step-by-step guide to finding, vetting, and onboarding international partners." },
      { icon: "🎯", type: "Excel", category: "Worksheet", title: "Target Account Scoring Worksheet", desc: "A weighted scoring system to prioritize your best-fit accounts for outreach." },
    ],
    note: "🔒 Resources are free. Just drop your email and I'll send the download links.",
  },

  // ──────────────────────────────────────────────
  //  9. Contact 联系方式
  // ──────────────────────────────────────────────
  contact: {
    eyebrow: "Contact",
    title: "Let's Build Something Global",
    subtitle: "Whether you're looking to expand into new markets, need a BD partner, or want to talk AI tools — I'd love to hear from you.",
    info: [
      { icon: "📧", label: "Email", value: "lorenzopiao126@gmail.com", href: "mailto:lorenzo@bd-global.com" },
      { icon: "💼", label: "LinkedIn", value: "https://www.linkedin.com/in/lorenzo-piao-634749391/", href: "#" },
      { icon: "📱", label: "WhatsApp", value: "+86 18601442770", href: "#" },
      { icon: "🌐", label: "Time Zone", value: "UTC+8 · Available globally", href: null },
    ],
    availabilityTitle: "Currently Available",
    availabilityDesc: "Open to new business opportunities, consulting projects, and speaking engagements. Typical response time: within 24 hours.",
    subjects: [
      "Business Partnership",
      "Market Research Inquiry",
      "Company Analysis Request",
      "AI for BD Consulting",
      "Speaking Engagement",
      "Other",
    ],
    submitButton: "Send Message",
    successTitle: "Message Sent!",
    successMsg: "Thanks for reaching out. I'll get back to you within 24 hours. In the meantime, feel free to connect on LinkedIn.",
  },

  // ──────────────────────────────────────────────
  //  10. Footer 页脚
  // ──────────────────────────────────────────────
  footer: {
    about: "International Business Development professional helping companies grow globally through strategic partnerships, market intelligence, and AI-powered productivity.",
    social: ["LinkedIn", "Twitter", "Email", "WhatsApp"],
    newsletterTitle: "Newsletter",
    newsletterDesc: "Get weekly BD insights in your inbox",
    newsletterPlaceholder: "your@email.com",
    newsletterButton: "Join",
    copyright: "© 2026 Lorenzo. All rights reserved. Built with passion for global business.",
  },
};

export type SiteContent = typeof siteContent;
