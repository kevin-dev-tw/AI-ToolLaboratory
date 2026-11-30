import type { ToolDetails } from '../tool-details';

export const detailsPart4: Record<string, ToolDetails> = {
  'canva-ai': {
    keyFeatures: [
      'Magic Studio: AI generation woven into the whole Canva editor',
      'Magic Write for copy, Magic Media for images and video',
      'Magic Edit/Eraser for inpainting and object removal',
      'Magic Design generates complete templates from a prompt or image',
      'Background remover, resize and brand-kit automation',
    ],
    bestFor: [
      'Non-designers producing social graphics, decks and marketing assets',
      'Small businesses handling all their own visuals',
      'Content creators who need volume more than pixel-perfect control',
      'Teams wanting one subscription for design + AI generation',
    ],
    pricingDetails: 'Free tier includes limited AI credits. Canva Pro ~$15/month (or ~$120/year) unlocks the full Magic Studio; Teams pricing adds collaboration and brand controls.',
    verdict: 'The most practical AI design tool for normal people. The AI features are not the absolute best in class individually, but having generation, editing and a huge template library in one editor makes Canva unbeatable for everyday design work.',
    faq: [
      {
        question: 'Are Canva AI features free?',
        answer: 'Partially — the free tier includes limited AI usage. Full Magic Studio access, background remover and unlimited generation need Pro.',
      },
      {
        question: 'Canva vs Adobe Express?',
        answer: 'Very similar products. Canva has a larger template ecosystem and friendlier UX; Express leans on Adobe\'s stock and Firefly integration. Try both free tiers and see which workflow clicks.',
      },
    ],
  },
  'figma-ai': {
    keyFeatures: [
      'First Draft generates editable UI mockups from a text prompt',
      'AI layer renaming, content generation and translation in-place',
      'Visual search: find designs and components by describing or sketching',
      'Auto-generated realistic text and images replacing lorem ipsum',
      'Prototype wiring suggestions to connect screens automatically',
    ],
    bestFor: [
      'Product designers already working in Figma',
      'Teams wanting to go from idea to editable mockup fast',
      'PMs and engineers making quick visual concepts',
      'Design systems teams automating tedious file housekeeping',
    ],
    pricingDetails: 'AI features are bundled into Figma plans with usage limits. Free/Starter gets limited AI actions; full AI usage comes with paid seats (Professional ~$15/editor/month, Organization and Enterprise above that).',
    verdict: 'Useful accelerant inside the tool designers already live in. First Draft is a solid starting point rather than a finished design, and the small conveniences (renaming, real content, visual search) quietly save real time.',
    faq: [
      {
        question: 'Do I need to pay extra for Figma AI?',
        answer: 'AI features are included in paid Figma seats with usage limits — there is no separate AI subscription, but heavy use requires a paid plan.',
      },
      {
        question: 'Can Figma AI design a whole app for me?',
        answer: 'It generates solid first drafts you then edit — think scaffolding, not finished design systems. Human judgment still does the real design work.',
      },
    ],
  },
  'tome': {
    keyFeatures: [
      'Generates complete narrative presentations from a single prompt',
      'AI-written outlines, text and matching imagery per slide',
      'Web-native format: responsive, embeddable, not locked to 16:9',
      'One-click theme restyling across the whole deck',
      'Embeds live content: Figma, videos, dashboards, tweets',
    ],
    bestFor: [
      'Founders building pitch and sales narratives quickly',
      'Consultants who want a story draft to refine, not a blank slide',
      'Teams sharing web-native decks instead of attachments',
      'Anyone prioritizing speed over granular design control',
    ],
    pricingDetails: 'Free tier with AI credit limits. Pro ~$16–20/month unlocks unlimited AI generation, custom branding and export options. Note: the product has shifted focus toward sales-oriented AI — check current positioning.',
    verdict: 'Great for getting a structured narrative draft fast, and the web-native format is refreshingly modern. PowerPoint refugees wanting pixel control will feel constrained — Tome is about speed and story, not slide precision.',
    faq: [
      {
        question: 'Can I export Tome to PowerPoint?',
        answer: 'Export options exist (PDF primarily) but Tome is really designed to be shared as a live link — that is where its interactive embeds and responsiveness shine.',
      },
      {
        question: 'Is Tome still focused on presentations?',
        answer: 'Tome has pivoted toward AI for sales and revenue teams. The presentation features remain, but check that its current direction still fits your use case before committing.',
      },
    ],
  },
  'beautiful-ai': {
    keyFeatures: [
      'Smart Slides auto-format as you add content — design rules built in',
      'AI generates full decks and individual slides from prompts',
      'Brand controls lock fonts, colors and layouts for consistency',
      'Rich animation and transition system without manual tweaking',
      'Team libraries of approved slides and templates',
    ],
    bestFor: [
      'Business teams who want consistently professional decks',
      'Consultants and sales teams producing client-facing presentations',
      'Anyone whose slides always end up misaligned and ugly',
      'Companies enforcing brand consistency across many presenters',
    ],
    pricingDetails: '14-day free trial. Pro ~$12/month (annual), Team ~$40–50/user/month adding brand controls, shared libraries and SSO on higher tiers.',
    verdict: 'The anti-PowerPoint: it constrains you into good design. If you fight alignment and spacing more than you write content, Beautiful.ai is a relief. Pixel-perfect designers will feel boxed in; everyone else ships better decks.',
    faq: [
      {
        question: 'Beautiful.ai vs Tome or Canva decks?',
        answer: 'Beautiful.ai is more structured and business-focused — smart layouts enforce design quality. Tome is more generative/narrative, Canva more flexible. For corporate decks, Beautiful.ai usually wins.',
      },
      {
        question: 'Can I control branding company-wide?',
        answer: 'Yes — team plans lock brand colors, fonts and approved templates so every deck stays on-brand no matter who builds it.',
      },
    ],
  },
  'framer-ai': {
    keyFeatures: [
      'Generates complete responsive websites from a text prompt',
      'AI copywriting, localization and image generation in the editor',
      'Real CMS, animations and breakpoints — a production website builder',
      'Publish instantly with hosting, SEO controls and analytics',
      'Figma import converts designs into live sites',
    ],
    bestFor: [
      'Designers shipping marketing sites without developers',
      'Startups needing a polished landing page today',
      'Freelancers building client sites fast',
      'Teams wanting AI generation plus real design control',
    ],
    pricingDetails: 'Free plan for basic sites on a framer subdomain. Site plans from ~$10/month (Mini) to ~$30+/month (Pro) for custom domains, CMS and higher limits.',
    verdict: 'The best AI website generator that is also a serious tool. Unlike pure prompt-to-site toys, Framer produces sites you can actually refine and ship professionally — the AI drafts, you art-direct.',
    faq: [
      {
        question: 'Framer vs Wix/Squarespace AI builders?',
        answer: 'Framer produces more design-forward, custom-feeling results and gives real layout control; Wix/Squarespace are more guided and template-rigid. Designers strongly prefer Framer.',
      },
      {
        question: 'Can I use my own domain and host elsewhere?',
        answer: 'Custom domains work on paid plans, but hosting stays on Framer — there is no export-to-static-HTML path for dynamic sites.',
      },
    ],
  },
  'tableau-ai': {
    keyFeatures: [
      'Tableau Agent answers data questions conversationally inside your dashboards',
      'Pulse surfaces metric insights and anomalies proactively',
      'AI-generated calculated fields, viz suggestions and data prep steps',
      'Explain Data surfaces statistical drivers behind a data point',
      'Built on enterprise-grade governance, permissions and certified data',
    ],
    bestFor: [
      'Enterprises already invested in the Tableau/Salesforce stack',
      'Analysts accelerating dashboard building and exploration',
      'Business users self-serving insights from governed data',
      'Organizations that cannot send data to casual AI tools',
    ],
    pricingDetails: 'Tableau AI features are bundled into Tableau+ and Enterprise tiers rather than sold standalone. Tableau Creator runs ~$75/user/month; AI capabilities depend on edition — pricing is enterprise-scale.',
    verdict: 'Serious analytics for serious organizations. Tableau AI makes governed data accessible to non-analysts and speeds up experts, but the platform cost and complexity only make sense if you are already in — or need — that world.',
    faq: [
      {
        question: 'Do I need Tableau already to use Tableau AI?',
        answer: 'Yes — it is a capability inside the Tableau platform, not a standalone tool. The value scales with your existing Tableau deployment.',
      },
      {
        question: 'Tableau AI vs Julius AI?',
        answer: 'Different leagues: Tableau AI is enterprise BI on governed data at scale; Julius is a lightweight upload-a-file-and-ask assistant. Small teams should start with Julius.',
      },
    ],
  },
  'julius-ai': {
    keyFeatures: [
      'Chat interface for data: upload CSV/Excel and ask questions in plain English',
      'Automatic charts, statistical analysis and forecasting',
      'Writes and runs Python/R behind the scenes for real analysis',
      'Handles multi-file joins, cleaning and transformations',
      'Export reports, notebooks and presentation-ready visuals',
    ],
    bestFor: [
      'Analysts and students who want instant answers from spreadsheets',
      'Researchers running statistics without writing code',
      'Marketers and ops people doing quick exploratory analysis',
      'Anyone who finds pandas intimidating but needs its power',
    ],
    pricingDetails: 'Free tier with limited messages. Basic ~$20/month, Standard ~$45/month for more usage, larger files and team features. Meaningfully cheaper than enterprise BI.',
    verdict: 'ChatGPT\'s data-analysis feature, dedicated. For quick spreadsheet questions and instant charts it is excellent and genuinely saves time; verify results on anything that matters, as with all AI analysis.',
    faq: [
      {
        question: 'Julius AI vs ChatGPT data analysis?',
        answer: 'Similar idea — both run code on uploaded files. Julius adds a more analysis-focused workflow, visualization polish and file management. If you already pay for ChatGPT, try its analysis first.',
      },
      {
        question: 'Is my uploaded data safe?',
        answer: 'Julius states files are processed in isolated environments and not used to train models. For sensitive corporate data, check your own policies and their current privacy terms.',
      },
    ],
  },
  'akkio': {
    keyFeatures: [
      'No-code predictive analytics: churn, lead scoring, forecasting',
      'Chat Explore and Chat Data Prep for conversational analysis and cleaning',
      'Generative reports and dashboards from raw data',
      'Agency-focused features: white-label reports for clients',
      'Connects to spreadsheets, warehouses and ad platforms',
    ],
    bestFor: [
      'Agencies building client-facing analytics and reports',
      'Ops and marketing teams wanting predictions without data scientists',
      'SMBs needing data cleaning and quick forecasts',
      'Teams democratizing data access for non-analysts',
    ],
    pricingDetails: 'Free trial available. Plans historically start ~$50–100/month range for teams, scaling with data volume, seats and white-label features. Aimed at businesses rather than casual users.',
    verdict: 'A practical no-code analytics layer, strongest for agencies and ops teams who need predictions and client reports without hiring data scientists. Less glamorous than chatbots, genuinely useful in the right workflow.',
    faq: [
      {
        question: 'Do I need to know ML to use Akkio?',
        answer: 'No — that is the point. Upload data, pick a target column (e.g., "will churn") and Akkio builds and explains the predictive model.',
      },
      {
        question: 'Who is Akkio mainly for?',
        answer: 'Agencies and SMB business teams. Its white-label reporting and ad-platform integrations are built for client-facing analytics work.',
      },
    ],
  },
};
