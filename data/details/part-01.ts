import type { ToolDetails } from '../tool-details';

export const detailsPart1: Record<string, ToolDetails> = {
  'adobe-firefly': {
    keyFeatures: [
      'Trained on Adobe Stock and licensed content — designed to be commercially safe',
      'Deep integration in Photoshop (Generative Fill) and Illustrator',
      'Text effects, generative recolor and template generation in Express',
      'Structure and style references for controlled composition',
      'Firefly Boards for collaborative moodboarding and remixing',
    ],
    bestFor: [
      'Creative professionals already inside the Adobe ecosystem',
      'Agencies and brands that need IP-safe, indemnified generation',
      'Photographers extending or editing images with Generative Fill',
      'Design teams wanting AI assistance inside familiar tools',
    ],
    pricingDetails: 'Free tier includes a monthly allotment of generative credits. Standalone Firefly plans start around $10/month; most users access it via Creative Cloud subscriptions, which bundle monthly credits.',
    verdict: 'The professional and legally safest option. Its images can be less adventurous than Midjourney, but integration with Photoshop workflows and clear licensing make it the responsible choice for commercial work.',
    faq: [
      {
        question: 'Is Adobe Firefly safe for commercial use?',
        answer: 'Yes — that is its main selling point. It is trained on licensed and public-domain content, and Adobe offers IP indemnification on enterprise plans.',
      },
      {
        question: 'Do I need Photoshop to use Firefly?',
        answer: 'No, the standalone web app covers generation, but the killer features (Generative Fill, Generative Expand) live inside Photoshop and Illustrator.',
      },
    ],
  },
  'github-copilot': {
    keyFeatures: [
      'Inline code completions that feel like autocomplete on steroids',
      'Copilot Chat answers questions with awareness of your open files and codebase',
      'Works inside VS Code, JetBrains, Neovim, Visual Studio and GitHub.com',
      'Copilot Workspace and agent mode can plan and edit across multiple files',
      'Enterprise features: policy controls, organization-wide seat management',
    ],
    bestFor: [
      'Professional developers who want AI help without leaving their IDE',
      'Teams already on GitHub looking for managed, policy-controlled AI',
      'Polyglot programmers — it handles mainstream and niche languages well',
      'Developers who prefer subtle assistance over a full AI IDE',
    ],
    pricingDetails: 'Free tier with monthly completion and chat limits. Pro is $10/month (or $100/year) for unlimited completions. Business $19/user/month adds policy management; Enterprise $39 adds deeper GitHub integration.',
    verdict: 'The default AI pair programmer for good reason: it is fast, stays out of your way and integrates everywhere. It is less ambitious than Cursor for multi-file work, but as everyday autocomplete-plus it is hard to beat.',
    faq: [
      {
        question: 'Is GitHub Copilot free now?',
        answer: 'There is a limited free tier. Students, teachers and maintainers of popular open-source projects get Pro free. Everyone else pays $10/month or uses the capped free plan.',
      },
      {
        question: 'Does Copilot work outside VS Code?',
        answer: 'Yes — official extensions exist for JetBrains IDEs, Neovim, Visual Studio and Xcode, plus chat on github.com and the mobile app.',
      },
    ],
  },
  'cursor': {
    keyFeatures: [
      'AI-native IDE (VS Code fork) with codebase-wide context indexing',
      'Composer/Agent mode edits multiple files from a single instruction',
      'Tab autocomplete predicts your next edit, not just the next token',
      'Chat with @-references to files, docs and symbols',
      'Choice of frontier models (Claude, GPT, Gemini) under one subscription',
    ],
    bestFor: [
      'Developers willing to switch editors for deeper AI integration',
      'Builders doing large refactors or scaffolding features across files',
      'Founders and indie hackers shipping prototypes fast',
      'VS Code users — settings, extensions and keybindings carry over',
    ],
    pricingDetails: 'Free Hobby tier with limited premium requests. Pro is $20/month with a monthly pool of fast premium requests and unlimited slow ones. Business is $40/user/month with admin controls and enforced privacy mode.',
    verdict: 'The most aggressive AI coding experience available. Where Copilot assists, Cursor collaborates — agent mode can implement whole features. The trade-off is committing to a new editor and managing request limits.',
    faq: [
      {
        question: 'Is Cursor just VS Code with AI?',
        answer: 'It is a VS Code fork, so the editor feels familiar and extensions mostly work, but the AI layer — codebase indexing, agent edits, predictive tab — is deeply custom.',
      },
      {
        question: 'Cursor vs GitHub Copilot?',
        answer: 'Copilot is a plugin that assists inside your existing IDE; Cursor is a whole IDE built around AI. For multi-file changes and agent workflows Cursor is stronger; for low-friction autocomplete in any IDE, Copilot wins.',
      },
    ],
  },
  'tabnine': {
    keyFeatures: [
      'Code completions with a strong emphasis on privacy and compliance',
      'Can run fully on-premises or in your VPC — code never leaves your network',
      'Trainable on your private repositories for personalized suggestions',
      'Chat, test generation, documentation and code review agents',
      'Broad IDE support: VS Code, JetBrains, Eclipse, Visual Studio and more',
    ],
    bestFor: [
      'Enterprises with strict data governance or air-gapped environments',
      'Teams that want suggestions trained on their own codebase',
      'Regulated industries (finance, healthcare, defense)',
      'Organizations needing provenance checks on AI-generated code',
    ],
    pricingDetails: 'Free Basic tier with short completions. Pro is around $12/user/month for full features; Enterprise (~$39/user/month) adds private deployment, custom models and advanced admin controls.',
    verdict: 'The privacy-first Copilot alternative. Its completions are less flashy than frontier-model tools, but the ability to self-host, train on private code and guarantee zero data retention makes it the enterprise-safe pick.',
    faq: [
      {
        question: 'Does Tabnine send my code to the cloud?',
        answer: 'Not necessarily — Enterprise can run entirely in your VPC or on-premises. Cloud plans use zero-retention processing, and Tabnine positions itself as never training on customer code without permission.',
      },
      {
        question: 'Can Tabnine learn our internal code style?',
        answer: 'Yes, that is a core feature. Connecting your repositories lets it suggest code matching your conventions, internal APIs and patterns.',
      },
    ],
  },
  'windsurf': {
    keyFeatures: [
      'Agentic IDE from Codeium with Cascade, an agent that works across your project',
      'Flows combine AI writes and developer edits in a continuous session',
      'Supercomplete predicts intent and next edits, not just syntax',
      'Memories persist context about your project between sessions',
      'VS Code-based, so familiar UI, themes and extensions',
    ],
    bestFor: [
      'Developers who want Cursor-style agents at a lower price',
      'Solo devs and small teams building and iterating quickly',
      'Users who want an agent that keeps working with less hand-holding',
      'VS Code users wanting an AI-native editor without relearning shortcuts',
    ],
    pricingDetails: 'Free tier with limited premium model credits. Pro is around $15/month with a monthly credit pool; Teams ~$30/user/month. Undercuts Cursor on headline pricing while offering a similar feature set.',
    verdict: 'The strongest Cursor competitor and a genuinely good agentic IDE. Cascade is capable, pricing is friendlier, and the pace of improvement is fast. Ecosystem and polish are a half-step behind the leader, but the gap keeps shrinking.',
    faq: [
      {
        question: 'How is Windsurf different from Cursor?',
        answer: 'Both are AI-native VS Code forks with agents. Windsurf\'s Cascade emphasizes long-running, less-interrupted agent sessions, and its pricing is slightly cheaper. Cursor has a larger user base and ecosystem.',
      },
      {
        question: 'Is there a free version?',
        answer: 'Yes — a free tier with limited credits on premium models, enough to evaluate the agent workflow before paying.',
      },
    ],
  },
  'runway': {
    keyFeatures: [
      'Gen-series models for text-to-video, image-to-video and video-to-video',
      'Motion Brush and camera controls for directing movement in a scene',
      'Act-One for transferring facial performances to characters',
      'Full editing suite: green screen, inpainting, slow motion, upscaling',
      'Used in real productions — film, music videos, advertising',
    ],
    bestFor: [
      'Filmmakers and editors prototyping shots and VFX',
      'Music video and commercial creators wanting stylized AI footage',
      'Agencies producing concept films for pitches',
      'Artists exploring AI video as a medium rather than just a generator',
    ],
    pricingDetails: 'Free tier with a small one-time credit grant. Standard is around $15/month (billed monthly, less annually) with monthly credits; Pro ~$35 and Unlimited ~$95 tiers add more credits and unlimited relaxed generation.',
    verdict: 'The most complete AI video toolbox. Generation quality competes with the best, and the surrounding editing features mean you can finish real work without leaving the platform. Costs add up quickly for heavy generation.',
    faq: [
      {
        question: 'How long can Runway videos be?',
        answer: 'Individual generations are short clips (typically up to ~10 seconds), but you can extend clips and edit them together in the built-in timeline for longer sequences.',
      },
      {
        question: 'Is Runway good for beginners?',
        answer: 'The basics are easy — type a prompt, get a clip. Mastering camera controls, motion brush and workflows takes practice, but the interface is far friendlier than node-based tools.',
      },
    ],
  },
  'sora': {
    keyFeatures: [
      'OpenAI\'s video model with strong physics and scene coherence',
      'Generates up to ~20 seconds of video at up to 1080p (on higher tiers)',
      'Storyboard, remix, blend and re-cut tools built into the web app',
      'Understands cinematic language: camera moves, lighting, styles',
      'Deep ChatGPT subscription integration',
    ],
    bestFor: [
      'Creators wanting the most coherent text-to-video generation',
      'Storyboard artists previsualizing scenes',
      'Marketers producing short conceptual clips',
      'ChatGPT Plus/Pro subscribers — access is bundled in',
    ],
    pricingDetails: 'Bundled with ChatGPT subscriptions rather than sold standalone: Plus ($20/month) gets limited generations at 720p; Pro ($200/month) unlocks 1080p, longer durations and far higher limits.',
    verdict: 'State of the art for raw text-to-video coherence, with clever editing tools on top. Access through ChatGPT is convenient if you already pay for it, though clip length and cost cap it as a prototyping tool rather than a production pipeline.',
    faq: [
      {
        question: 'Can I buy Sora without ChatGPT?',
        answer: 'Currently Sora access comes bundled with ChatGPT Plus and Pro subscriptions — there is no cheaper standalone plan.',
      },
      {
        question: 'How does Sora compare to Runway?',
        answer: 'Sora tends to produce more coherent, physically plausible shots from a prompt; Runway offers finer directing controls (motion brush, camera paths) and a fuller editing suite.',
      },
    ],
  },
  'pika': {
    keyFeatures: [
      'Playful, fast text-to-video and image-to-video generation',
      'Pikaffects: one-click effects (melt, inflate, explode, cake-ify) that went viral',
      'Scene ingredients let you combine characters, objects and styles',
      'Lip sync and sound-effect generation features',
      'Very low learning curve compared to pro video tools',
    ],
    bestFor: [
      'Social media creators making eye-catching short clips',
      'Memers and casual users who want fun effects without a learning curve',
      'Marketers testing quick video concepts',
      'Anyone who finds pro tools like Runway intimidating',
    ],
    pricingDetails: 'Free tier with limited monthly credits. Paid plans start around $10/month (Standard) up to ~$95/month for higher credit allotments and commercial-friendly features.',
    verdict: 'The most fun AI video tool. Pika trades some realism for speed, personality and viral-ready effects — perfect for social content, less suited to serious cinematic work.',
    faq: [
      {
        question: 'What are Pikaffects?',
        answer: 'One-click physics-defying effects — squish, melt, explode, inflate — applied to objects in an image. They are Pika\'s signature feature and a big reason for its social media popularity.',
      },
      {
        question: 'Is Pika free?',
        answer: 'There is a free tier with monthly credits. Watermark-free and higher-volume generation requires a paid plan.',
      },
    ],
  },
};
