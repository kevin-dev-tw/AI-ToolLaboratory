import type { ToolDetails } from '../tool-details';

export const detailsPart7: Record<string, ToolDetails> = {
  'chatgpt-translator': {
    keyFeatures: [
      'Translation powered by LLMs rather than traditional MT engines',
      'Handles nuance, tone and context better than word-swapping translation',
      'Browser extensions for translating selected text anywhere',
      'Style control: formal, casual, localized phrasing',
      'Summarize and explain alongside translating',
    ],
    bestFor: [
      'Users translating nuanced text where tone matters',
      'Language learners who want explanations with translations',
      'Professionals handling idiomatic or technical content',
      'Anyone wanting LLM quality in a translation workflow',
    ],
    pricingDetails: 'Typically free or low-cost as a community tool/extension; heavy users bring their own API key and pay OpenAI per token, which stays cheap for normal volumes.',
    verdict: 'A clever use of LLMs for translation — context-aware and often more natural than traditional engines for tricky text. Less convenient than DeepL for documents; better for nuance and learning.',
    faq: [
      {
        question: 'How is this different from DeepL?',
        answer: 'It uses a general LLM, so it can explain, adapt tone and handle unusual context. DeepL is purpose-built, faster for documents and does not need an API key.',
      },
      {
        question: 'Do I need a ChatGPT subscription?',
        answer: 'Depends on the implementation — many versions accept your own OpenAI API key, and some offer free access. Check the specific extension or app you use.',
      },
    ],
  },
  'translate-video': {
    keyFeatures: [
      'Dubs videos into multiple languages automatically',
      'Voice cloning keeps the original speaker\'s voice in new languages',
      'Automatic subtitles, captions and transcript generation',
      'Lip-sync adjustment on supported plans',
      'Handles the full pipeline: transcribe, translate, voice, subtitle',
    ],
    bestFor: [
      'Creators localizing YouTube and course content',
      'Businesses translating training and marketing videos',
      'Educators reaching multilingual audiences',
      'Teams avoiding manual dubbing workflows and costs',
    ],
    pricingDetails: 'Usage-based/subscription plans typically start ~$20–50/month depending on minutes of video processed; higher tiers add voice cloning and lip-sync. Enterprise pricing for volume.',
    verdict: 'A solid automated dubbing pipeline that collapses what used to be a multi-vendor process into one upload. Output still benefits from human review on important content, but the time savings are enormous.',
    faq: [
      {
        question: 'Does it keep my voice when translating?',
        answer: 'Yes — voice cloning preserves the original speaker\'s voice across languages on supported plans, which is the main draw over plain subtitles.',
      },
      {
        question: 'How accurate is automated video translation?',
        answer: 'Good for standard speech in major languages; review idioms, names and technical terms. Most teams do a light human pass on published content.',
      },
    ],
  },
  'reverso': {
    keyFeatures: [
      'Translation with real-world context: example sentences from actual usage',
      'Context dictionary showing how words are used in real texts',
      'Conjugation, synonyms and grammar tools',
      'Document translation and a language-learning module',
      'Browser extension for translating while reading',
    ],
    bestFor: [
      'Language learners who want usage context, not just equivalents',
      'Translators checking how phrases are actually used',
      'Students studying conjugation and idioms',
      'Readers translating web content inline',
    ],
    pricingDetails: 'Free tier covers core translation and context features generously. Premium ~€6–10/month removes limits, adds document translation and advanced features.',
    verdict: 'More than a translator — the context dictionary makes it a genuine learning tool. For understanding how words behave in real sentences, it beats plain machine translation hands down.',
    faq: [
      {
        question: 'Reverso vs DeepL?',
        answer: 'DeepL produces slicker sentence-level translations; Reverso\'s edge is contextual examples and learning tools. Learners get more from Reverso, bulk translation from DeepL.',
      },
      {
        question: 'Is Reverso good for learning a language?',
        answer: 'One of the best for context — seeing words in real example sentences builds intuition that dictionary definitions cannot.',
      },
    ],
  },
  'intercom': {
    keyFeatures: [
      'Fin AI agent resolves customer questions instantly from your help content',
      'Full support platform: inbox, ticketing, help center, live chat',
      'Fin uses GPT-class models with your knowledge base, cites sources',
      'Workflow automation, routing and agent copilot features',
      'Deep product-tour and outbound messaging capabilities',
    ],
    bestFor: [
      'SaaS companies wanting AI-first customer support',
      'Teams drowning in repetitive support questions',
      'Product-led companies needing in-app messaging plus support',
      'Organizations wanting one platform for the whole support stack',
    ],
    pricingDetails: 'Platform seats from ~$29–132/seat/month by tier; Fin AI resolutions are billed additionally (historically ~$0.99 per resolved conversation). Costs scale with support volume.',
    verdict: 'The strongest AI-first support platform — Fin genuinely deflects large volumes of tickets when fed good help content. Premium pricing makes sense when resolution savings outweigh per-seat costs.',
    faq: [
      {
        question: 'How well does Fin actually resolve tickets?',
        answer: 'With a solid knowledge base, typically 30–60% of conversations without human help. Quality depends heavily on your documentation coverage.',
      },
      {
        question: 'Is Intercom overkill for a small team?',
        answer: 'Possibly — pricing assumes meaningful ticket volume. Very small teams might start with Tidio or a lighter tool and graduate later.',
      },
    ],
  },
  'drift': {
    keyFeatures: [
      'Conversational marketing: chatbots qualify and route leads in real time',
      'AI chat engages visitors, books meetings and captures intent',
      'Playbooks personalize conversations by account and behavior',
      'Deep CRM and sales-tool integrations (Salesforce-centric)',
      'Now part of Salesloft — aligned to revenue workflows',
    ],
    bestFor: [
      'B2B companies converting website traffic into sales pipeline',
      'Sales teams wanting AI to qualify leads before humans engage',
      'Account-based marketing programs personalizing by company',
      'Revenue teams already on Salesloft/Salesforce',
    ],
    pricingDetails: 'Historically premium/enterprise pricing — plans commonly ranged ~$2,500+/month for meaningful tiers, with custom quotes post-Salesloft acquisition. Not a budget tool.',
    verdict: 'A revenue tool wearing a chat widget — excellent for B2B pipeline generation where a qualified meeting is worth hundreds of dollars. Small businesses wanting simple support chat should look at Tidio instead.',
    faq: [
      {
        question: 'Is Drift for support or sales?',
        answer: 'Primarily sales and marketing — qualifying leads and booking meetings. It can deflect support questions but that is not its center of gravity.',
      },
      {
        question: 'What happened to Drift after the acquisition?',
        answer: 'Salesloft acquired Drift in 2024 and is folding its conversational AI into the broader revenue-orchestration platform.',
      },
    ],
  },
  'ada': {
    keyFeatures: [
      'AI agent that autonomously resolves customer inquiries end to end',
      'Trained on your help center, order systems and business logic',
      'Omnichannel: chat, email, voice and social messaging',
      'Reasoning engine takes actions (refunds, order lookups), not just answers',
      'Enterprise integrations: Salesforce, Zendesk, Shopify and more',
    ],
    bestFor: [
      'High-volume consumer brands (e-commerce, fintech, travel)',
      'Teams wanting true automation — actions, not just FAQ answers',
      'Enterprises needing multilingual support across channels',
      'CX organizations measured on resolution rate and CSAT',
    ],
    pricingDetails: 'Custom enterprise pricing based on resolution volume and channels — typically a meaningful annual commitment. Positioned for mid-market and enterprise, not small business.',
    verdict: 'A serious autonomous CX agent — its strength is taking real actions inside your systems, which is where deflection numbers actually come from. Enterprise price tags match enterprise ambitions.',
    faq: [
      {
        question: 'How is Ada different from a chatbot?',
        answer: 'Traditional bots match keywords and hand off; Ada\'s AI agent reasons, uses your content and executes actions like refunds or lookups autonomously.',
      },
      {
        question: 'What volume justifies Ada?',
        answer: 'It targets companies with substantial ticket volume where automation savings cover enterprise pricing — think tens of thousands of conversations monthly.',
      },
    ],
  },
  'zendesk-ai': {
    keyFeatures: [
      'AI agents and copilot layered onto the industry-standard support suite',
      'Bots resolve common issues; agent copilot drafts and suggests responses',
      'Intelligent triage routes and prioritizes tickets automatically',
      'Knowledge-base generation and content-gap analysis',
      'Voice, QA and workforce-management AI in higher tiers',
    ],
    bestFor: [
      'Companies already on Zendesk wanting AI without replatforming',
      'Support teams needing enterprise reliability and compliance',
      'Organizations wanting AI across the full ticket lifecycle',
      'Large teams where routing and triage alone save hours',
    ],
    pricingDetails: 'Zendesk Suite plans ~$55–115+/agent/month; AI agents and advanced features often carry additional per-resolution or add-on costs. Enterprise pricing varies by configuration.',
    verdict: 'The safe enterprise bet — AI integrated everywhere in a platform thousands of companies already trust. Less magical than AI-native challengers, but the operational depth is unmatched at scale.',
    faq: [
      {
        question: 'Do I need Zendesk to use Zendesk AI?',
        answer: 'Yes — it is an AI layer inside the Zendesk Suite, not a standalone product. Its value is proportional to your Zendesk investment.',
      },
      {
        question: 'Zendesk AI vs Intercom Fin?',
        answer: 'Both add AI resolution to a support platform. Intercom feels more AI-native and product-led; Zendesk deeper on enterprise ops, voice and workforce tooling.',
      },
    ],
  },
  'tidio': {
    keyFeatures: [
      'Live chat plus Lyro AI agent answering questions from your content',
      'Visual chatbot builder for flows, carts and lead capture',
      'E-commerce focused: Shopify/WooCommerce integrations, cart recovery',
      'Unified inbox for chat, email, Instagram and Messenger',
      'Fast setup — genuinely running in under an hour',
    ],
    bestFor: [
      'Small e-commerce stores adding chat support and AI answers',
      'SMBs wanting live chat + bots without enterprise pricing',
      'Shopify merchants doing cart recovery and order questions',
      'Teams needing a simple, affordable first support stack',
    ],
    pricingDetails: 'Free plan covers basic live chat and limited Lyro conversations. Paid plans ~$29–59/month for more chats and bots; Lyro AI billed by conversation volume from ~$39/month.',
    verdict: 'The friendly SMB option — fast to set up, e-commerce aware and affordable. Lyro AI is a genuine bonus at this price point. Not as deep as Intercom/Zendesk, nor priced like them.',
    faq: [
      {
        question: 'Is Tidio really free?',
        answer: 'There is a workable free plan with live chat and small AI/bot limits — enough to run a real store\'s chat. Growth and automation need paid plans.',
      },
      {
        question: 'Tidio vs Intercom for a small store?',
        answer: 'Tidio wins on price and simplicity; Intercom on AI power and platform depth. Small e-commerce almost always should start with Tidio.',
      },
    ],
  },
};
