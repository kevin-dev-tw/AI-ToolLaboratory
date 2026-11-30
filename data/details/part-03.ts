import type { ToolDetails } from '../tool-details';

export const detailsPart3: Record<string, ToolDetails> = {
  'notion-ai': {
    keyFeatures: [
      'AI embedded across Notion: drafting, summarizing, translating and autofill in databases',
      'Ask questions across your workspace plus connected Slack, Drive and more',
      'Database autofill summarizes, classifies and extracts fields at scale',
      'Inline writing help: continue, improve, change tone, fix grammar',
      'Meeting notes and doc Q&A without leaving the page you are on',
    ],
    bestFor: [
      'Teams whose knowledge already lives in Notion',
      'Project managers summarizing docs, specs and meeting notes',
      'Content teams drafting inside their editorial workspace',
      'Anyone who wants AI where they work rather than another app',
    ],
    pricingDetails: 'Available as an add-on or bundled into newer Notion plans — roughly $8–10/user/month depending on billing. Limited free AI responses let you try before buying.',
    verdict: 'Worth it if Notion is already your workspace — the killer feature is Q&A over your own docs and connected apps. If you do not use Notion, standalone assistants offer more model power for similar money.',
    faq: [
      {
        question: 'Is Notion AI a separate app?',
        answer: 'No — it lives inside Notion pages, databases and the sidebar. Its main advantage is context: it can search and reason over your whole workspace.',
      },
      {
        question: 'Can Notion AI search my Slack and Google Drive?',
        answer: 'Yes — connectors let it answer questions using content from integrated tools, which makes it a lightweight enterprise search.',
      },
    ],
  },
  'jasper': {
    keyFeatures: [
      'Purpose-built for marketing: campaigns, ads, emails, landing pages',
      'Brand Voice learns your style and enforces it across outputs',
      'Campaign workflows generate a full asset set from one brief',
      'SEO mode and integrations with Surfer-style optimization',
      'Team spaces, approval flows and enterprise-grade controls',
    ],
    bestFor: [
      'Marketing teams producing high volumes of on-brand copy',
      'Agencies managing multiple client voices and campaigns',
      'Content ops needing consistency across many writers',
      'Businesses wanting guardrails, not just a chat window',
    ],
    pricingDetails: 'No meaningful free tier (short trial). Creator ~$39–49/month, Pro ~$59–69/seat/month with campaigns and brand voices; Business is custom pricing for enterprise controls.',
    verdict: 'The marketing-specialized AI writer. If your job is producing on-brand marketing copy at volume, the workflows justify the premium. For general writing, a frontier chatbot does the same for less.',
    faq: [
      {
        question: 'Is Jasper better than ChatGPT for marketing?',
        answer: 'For structured marketing work, yes — brand voice enforcement, campaign briefs and templates reduce the prompt engineering you would otherwise do in ChatGPT. For one-off copy, ChatGPT is cheaper.',
      },
      {
        question: 'Does Jasper have a free plan?',
        answer: 'No ongoing free tier — only a short trial. It is positioned as a professional tool and priced accordingly.',
      },
    ],
  },
  'copy-ai': {
    keyFeatures: [
      'Templates for ads, social posts, emails, product descriptions and blogs',
      'Workflows automate multi-step content pipelines end to end',
      'Brand voice and infobase to keep outputs consistent',
      'Go-to-market features: prospecting, lead enrichment and sales copy',
      'Chat interface alongside structured tools',
    ],
    bestFor: [
      'Small marketing teams wanting templates over blank-page prompting',
      'Sales teams automating outreach and research',
      'Solopreneurs who need decent copy fast and cheap',
      'Teams building repeatable content pipelines',
    ],
    pricingDetails: 'Free tier with a small monthly word/credit allowance. Starter ~$49/month, Advanced ~$249/month for workflow seats and volume; enterprise pricing for go-to-market teams.',
    verdict: 'A pragmatic, template-driven copy tool that has pivoted toward go-to-market automation. The free tier is genuinely usable for light work; the workflow builder is the differentiator at higher tiers.',
    faq: [
      {
        question: 'Is Copy.ai free to use?',
        answer: 'Yes — the free tier covers light usage and is fine for occasional copy. Regular production work needs a paid plan.',
      },
      {
        question: 'Copy.ai vs Jasper?',
        answer: 'Both target marketers. Jasper leans toward brand governance and campaign workflows for larger teams; Copy.ai is cheaper to start and stronger on sales/GTM automation.',
      },
    ],
  },
  'writesonic': {
    keyFeatures: [
      'Article Writer produces SEO-oriented long-form content with research',
      'Chatsonic chatbot with web access, image generation and voice',
      'Built-in SEO checker and optimization suggestions',
      'Templates for ads, product copy, emails and landing pages',
      'Brand voice, knowledge base and WordPress publishing',
    ],
    bestFor: [
      'Bloggers and content marketers shipping SEO articles quickly',
      'Small businesses wanting one tool for chat + content + images',
      'Affiliate and niche-site builders producing volume content',
      'Budget-conscious users who want an all-in-one',
    ],
    pricingDetails: 'Free trial with limited credits. Individual ~$16–20/month, Standard ~$79–99/month for more words/users; professional and enterprise tiers scale for teams and agencies.',
    verdict: 'A versatile content suite that tries to do everything — chatbot, articles, SEO, images — at a competitive price. Depth on any single feature trails specialists, but the breadth-per-dollar is strong.',
    faq: [
      {
        question: 'Can Writesonic write full blog posts?',
        answer: 'Yes — the Article Writer researches a topic and drafts full SEO-oriented posts. As with all AI content, human editing for accuracy and originality is essential.',
      },
      {
        question: 'Does it have a chatbot like ChatGPT?',
        answer: 'Yes — Chatsonic is its chat interface, with web access and integrations. It is bundled into the same subscription.',
      },
    ],
  },
  'grammarly': {
    keyFeatures: [
      'Real-time grammar, spelling and punctuation correction everywhere you type',
      'Tone detection and rewrite suggestions for clarity and engagement',
      'Generative AI: draft, rewrite, brainstorm and reply in your voice',
      'Plagiarism checker and citation tools (Premium)',
      'Style guides and analytics for teams (Business)',
    ],
    bestFor: [
      'Professionals who want cleaner emails and documents everywhere',
      'Non-native English speakers polishing business writing',
      'Students checking essays for grammar and originality',
      'Teams enforcing consistent, on-brand writing quality',
    ],
    pricingDetails: 'Strong free tier covering grammar and tone basics. Premium ~$12/month (annual) adds rewrites, plagiarism and AI generation; Business ~$15/member/month for style guides and analytics.',
    verdict: 'The default writing companion for a reason — it works invisibly in every app and catches what you miss. The free tier alone is worth installing; premium is justified if you live in email and docs.',
    faq: [
      {
        question: 'Is the free version of Grammarly enough?',
        answer: 'For everyday correctness, yes. Premium adds tone rewrites, full-sentence suggestions, plagiarism checks and higher AI limits — worth it for heavy writers.',
      },
      {
        question: 'Grammarly vs ChatGPT for writing help?',
        answer: 'Different jobs: Grammarly improves what you wrote, inline, everywhere; ChatGPT generates content from scratch. Many people use both.',
      },
    ],
  },
  'perplexity': {
    keyFeatures: [
      'Answer engine: AI responses grounded in live web results with citations',
      'Pro search runs deeper multi-step research automatically',
      'Spaces organize research threads and files per project',
      'Choice of frontier models for subscribers',
      'Discover feed and finance/academic search modes',
    ],
    bestFor: [
      'Researchers who want sourced, verifiable answers fast',
      'Journalists and analysts doing quick fact-gathering',
      'Students writing papers who need real citations',
      'Anyone replacing Google for question-style searches',
    ],
    pricingDetails: 'Generous free tier with unlimited basic searches and a few Pro searches daily. Pro is $20/month for 300+ Pro searches/day, model choice and file analysis.',
    verdict: 'The best AI tool for research, full stop. Cited, current answers make it far more trustworthy than chatbots for facts. It complements rather than replaces a general assistant — use it wherever accuracy matters.',
    faq: [
      {
        question: 'Is Perplexity more accurate than ChatGPT?',
        answer: 'For factual, current questions generally yes — every answer is grounded in live sources you can check. Chatbots without browsing rely on training data and can confidently hallucinate.',
      },
      {
        question: 'Is the free version usable?',
        answer: 'Very — unlimited standard searches plus several Pro searches a day. Only heavy researchers need the paid tier.',
      },
    ],
  },
  'character-ai': {
    keyFeatures: [
      'Chat with millions of user-created characters: fictional, historical, original',
      'Create your own characters with custom personalities and voices',
      'Group chats with multiple characters at once',
      'Voice conversations and calls on mobile',
      'Strong at staying in-character for roleplay and storytelling',
    ],
    bestFor: [
      'Writers and roleplayers developing characters and stories',
      'Fans chatting with fictional personalities',
      'Language learners practicing conversation',
      'Casual users wanting entertainment more than productivity',
    ],
    pricingDetails: 'Core experience is free. c.ai+ (~$10/month) adds priority access, faster responses and early features. Entertainment-focused rather than a productivity tool.',
    verdict: 'The leading character roleplay platform — impressively in-character and genuinely fun. It is an entertainment product, not a work tool; go in with those expectations and it delivers.',
    faq: [
      {
        question: 'Is Character.AI free?',
        answer: 'Yes, the main experience is free. The optional c.ai+ subscription removes queues and speeds things up.',
      },
      {
        question: 'Can I create my own characters?',
        answer: 'Yes — define a personality, greeting and example dialogue, then share publicly or keep private. It is the platform\'s core creative feature.',
      },
    ],
  },
  'poe': {
    keyFeatures: [
      'One subscription accesses many frontier models (GPT, Claude, Gemini, Llama and more)',
      'Create custom bots with prompts, knowledge bases and model choice',
      'Bot ecosystem: thousands of community-built specialized bots',
      'Multi-bot chats and side-by-side model comparison',
      'Cross-platform: web, iOS, Android, desktop',
    ],
    bestFor: [
      'Users who want to compare models without multiple subscriptions',
      'People who switch between models for different tasks',
      'Bot creators building and sharing specialized assistants',
      'Anyone wanting frontier models in one clean interface',
    ],
    pricingDetails: 'Daily free points cover light use across models. Subscription ~$20/month (or ~$200/year) gives a large monthly compute-point pool for premium models.',
    verdict: 'The smartest way to access every major model through one subscription and interface. Individual power users of one model may prefer native apps, but for breadth and comparison Poe is unmatched value.',
    faq: [
      {
        question: 'Is Poe cheaper than separate subscriptions?',
        answer: 'If you would otherwise pay for two or more AI subscriptions, yes — one fee covers all major models. Heavy single-model users may hit point limits versus a native plan.',
      },
      {
        question: 'Can I build bots on Poe?',
        answer: 'Yes — create bots with custom prompts, knowledge bases and your choice of underlying model. Creators can even earn from popular bots.',
      },
    ],
  },
};
