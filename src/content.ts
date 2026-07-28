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
    name: "Lorenzo",              // 你的名字（显示在导航栏左上角）
    tagline: "International Business Development",  // 副标题
  },

  // ──────────────────────────────────────────────
  //  2. 首页 Hero 区域
  // ──────────────────────────────────────────────
  hero: {
    greeting: "HELLO, WORLD",     // 问候语上方的小字
    name: "Lorenzo",              // 大标题中的名字
    tagline: "Driving global business growth through strategic partnerships, data-driven insights, and AI-powered productivity.",
    available: true,              // 是否显示"Available for new opportunities"状态
    availableText: "Available for new opportunities",
    skills: [
      { label: "International Business Development", icon: "🌍" },
      { label: "B2B Sales", icon: "🤝" },
      { label: "Market Research", icon: "📊" },
      { label: "Business Strategy", icon: "🎯" },
      { label: "AI Productivity", icon: "🤖" },
    ],
    primaryButton: "Let's Connect",   // 主按钮文字
    secondaryButton: "Learn More",    // 次按钮文字
  },

  // ──────────────────────────────────────────────
  //  3. About 关于我
  // ──────────────────────────────────────────────
  about: {
    eyebrow: "About Me",
    title: "Global Business Development Professional",
    subtitle: "Bridging markets, cultures, and technologies to create sustainable business growth worldwide.",
    stats: [
      { number: 8,  suffix: "+", label: "Years in International Trade", icon: "🏢" },
      { number: 30, suffix: "+", label: "Countries Covered",            icon: "🌏" },
      { number: 200, suffix: "+", label: "Business Partners",           icon: "🤝" },
      { number: 50, suffix: "+", label: "Deals Closed",                 icon: "📋" },
    ],
    storyTitle: "My Story",
    story: [
      "With extensive experience in international business development, I specialize in connecting companies with global opportunities. My approach combines traditional relationship-building with cutting-edge AI tools to deliver measurable results.",
      "I've worked across diverse industries and markets, from technology and manufacturing to consumer goods, helping businesses navigate complex international landscapes. I believe that in today's interconnected world, the right strategy combined with the right technology can unlock unprecedented growth.",
      "When I'm not closing deals or analyzing markets, I'm exploring how AI can transform business development workflows — from automated lead research to intelligent market intelligence dashboards.",
    ],
    expertiseTitle: "Core Expertise",
    expertise: [
      { area: "B2B & B2C Sales Strategy", desc: "End-to-end sales cycle management for both enterprise and consumer markets." },
      { area: "Market Entry & Expansion", desc: "Strategic planning for entering new international markets with localized approaches." },
      { area: "Partner Ecosystem Building", desc: "Identifying, nurturing, and managing strategic partnerships across borders." },
      { area: "AI-Driven Business Intelligence", desc: "Leveraging AI tools for market analysis, lead generation, and workflow automation." },
    ],
  },

  // ──────────────────────────────────────────────
  //  4. Blog 博客
  // ──────────────────────────────────────────────
  blog: {
    eyebrow: "Blog",
    title: "Insights & Field Notes",
    subtitle: "Practical insights on international business development, sales strategy, and the AI tools shaping the future of BD.",
    posts: [
      {
        title: "Building a Global B2B Pipeline from Scratch",
        category: "Business Development",
        date: "Jul 2026",
        readTime: "8 min",
        excerpt: "A practical framework for identifying, qualifying, and converting international B2B leads into long-term partnerships.",
        tag: "B2B",
      },
      {
        title: "Cross-Cultural Negotiation: What Actually Works",
        category: "Sales Strategy",
        date: "Jun 2026",
        readTime: "6 min",
        excerpt: "Lessons learned from negotiating deals across 30+ countries — the unspoken rules that make or break agreements.",
        tag: "Strategy",
      },
      {
        title: "The Shift from 2B to 2B+2C: A Hybrid Playbook",
        category: "Business Strategy",
        date: "May 2026",
        readTime: "10 min",
        excerpt: "How to expand a B2B business into B2C without diluting your brand or overextending your resources.",
        tag: "Growth",
      },
      {
        title: "5 AI Tools That Cut My BD Research Time by 70%",
        category: "AI Productivity",
        date: "Apr 2026",
        readTime: "7 min",
        excerpt: "The exact AI tools and workflows I use daily for lead enrichment, competitive analysis, and outreach personalization.",
        tag: "AI",
      },
      {
        title: "Market Entry Strategy: ASEAN Edition",
        category: "Market Research",
        date: "Mar 2026",
        readTime: "12 min",
        excerpt: "A deep dive into entering Southeast Asian markets — regulatory landscapes, cultural nuances, and partnership models.",
        tag: "Research",
      },
      {
        title: "Why Your Outreach Emails Are Failing (And How to Fix Them)",
        category: "Sales Strategy",
        date: "Feb 2026",
        readTime: "5 min",
        excerpt: "The common mistakes killing your cold outreach response rates, with templates that actually get replies.",
        tag: "Outreach",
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
      { icon: "📧", label: "Email", value: "lorenzo@bd-global.com", href: "mailto:lorenzo@bd-global.com" },
      { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/lorenzo-bd", href: "#" },
      { icon: "📱", label: "WhatsApp", value: "+1 (555) 123-4567", href: "#" },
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
