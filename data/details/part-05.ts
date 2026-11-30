import type { ToolDetails } from '../tool-details';

export const detailsPart5: Record<string, ToolDetails> = {
  'huggingface': {
    keyFeatures: [
      'The central hub for open-source AI: 1M+ models, datasets and demos',
      'Spaces host live interactive demos of almost any model',
      'Inference API and endpoints to deploy models without infrastructure',
      'Transformers, diffusers and other standard open-source libraries',
      'AutoTrain and fine-tuning tools, plus private repos for teams',
    ],
    bestFor: [
      'ML engineers sourcing and deploying open models',
      'Researchers sharing models, datasets and reproducible demos',
      'Developers prototyping on hosted inference before self-hosting',
      'Teams wanting private model hubs and enterprise deployment',
    ],
    pricingDetails: 'Core platform is free — models, datasets, public Spaces and libraries cost nothing. Paid compute: Inference Endpoints billed hourly (~$0.03–$10+/hr by GPU), PRO $9/month, Enterprise/Team plans for private infrastructure.',
    verdict: 'The GitHub of machine learning — if an open model exists, it lives here. Essential infrastructure for anyone building with open-source AI, though actually productionizing things still requires engineering skill.',
    faq: [
      {
        question: 'Is Hugging Face free?',
        answer: 'The platform and community content are free. You pay for compute — hosted inference endpoints, GPU Spaces and training — or run open models on your own hardware at no license cost.',
      },
      {
        question: 'Do I need to be an ML expert to use it?',
        answer: 'To browse demos and call the Inference API, no. To fine-tune and productionize models, real ML engineering knowledge helps a lot.',
      },
    ],
  },
  'replicate': {
    keyFeatures: [
      'Run thousands of open-source models via a simple cloud API',
      'One-line model calls: image, video, audio, LLMs and more',
      'Push your own models with Cog and deploy on managed GPUs',
      'Fine-tune popular models (e.g., SDXL, Llama) on your data',
      'Pay-per-second billing — no idle GPU costs',
    ],
    bestFor: [
      'Developers shipping AI features without managing GPU infrastructure',
      'Teams prototyping across many open models quickly',
      'Startups needing image/video/audio generation via API',
      'Engineers deploying custom or fine-tuned models without ops work',
    ],
    pricingDetails: 'Pure usage pricing — billed per second of compute by GPU type (CPU from fractions of a cent/sec, GPUs from ~$0.0002–$0.005+/sec). No subscription; private deployments add uptime costs.',
    verdict: 'The fastest path from open model to production API. Breadth of the model catalog plus sane per-second billing make it the default for AI-powered features; costs need watching at real scale.',
    faq: [
      {
        question: 'Replicate vs Hugging Face inference?',
        answer: 'Overlapping services. Replicate is more API-production focused with per-second billing and easy custom deployments; HF has the bigger model hub plus endpoints. Many teams try both.',
      },
      {
        question: 'How much does it cost to run a model?',
        answer: 'Depends on the model and GPU — an SDXL image costs roughly a cent or two of GPU time. You pay only for actual compute seconds.',
      },
    ],
  },
  'otter-ai': {
    keyFeatures: [
      'Real-time transcription of meetings, lectures and interviews',
      'OtterPilot auto-joins Zoom/Meet/Teams and takes notes for you',
      'AI summaries, action items and an AI chat over your meetings',
      'Speaker identification and searchable archive of everything said',
      'Slide capture and integrations with calendars and CRMs',
    ],
    bestFor: [
      'Professionals in back-to-back meetings who need reliable notes',
      'Journalists and researchers transcribing interviews',
      'Students recording lectures',
      'Teams wanting searchable institutional memory of calls',
    ],
    pricingDetails: 'Free tier ~300 minutes/month, max 30 min per conversation. Pro ~$17/month, Business ~$30/user/month for more minutes, team features and admin controls.',
    verdict: 'The reliable default for meeting transcription. Accuracy is strong on clear English audio, and the auto-join pilot genuinely saves note-taking effort. Weak accents and crosstalk still trip it up occasionally.',
    faq: [
      {
        question: 'Can Otter join meetings without me?',
        answer: 'Yes — OtterPilot can auto-join your scheduled Zoom, Meet or Teams calls, record, transcribe and send you the summary afterward.',
      },
      {
        question: 'Otter vs Fireflies?',
        answer: 'Very close competitors. Otter is slightly stronger on live transcription and education use; Fireflies on conversation intelligence and integrations. Compare their free tiers on your real meetings.',
      },
    ],
  },
  'krisp': {
    keyFeatures: [
      'AI noise cancellation removing background sounds on both ends of a call',
      'Works as a virtual mic/speaker layer with any meeting app',
      'Echo and voice cancellation, plus accent conversion features',
      'Meeting transcription and AI notes built in',
      'On-device processing — audio stays local',
    ],
    bestFor: [
      'Remote workers in noisy environments (home, cafes, offices)',
      'Call-center agents needing cleaner audio for customers',
      'Anyone whose mic picks up keyboards, pets or traffic',
      'Podcasters recording in imperfect rooms',
    ],
    pricingDetails: 'Free tier gives limited daily noise-cancellation minutes. Pro ~$8–12/month for unlimited use; Business/Enterprise add team management and call-center features.',
    verdict: 'Does one thing extremely well — kills background noise so well that cheap mics sound clean. If call audio quality is your problem, this is the focused fix; the added transcription makes it a broader meeting tool.',
    faq: [
      {
        question: 'Does Krisp work with any app?',
        answer: 'Yes — it sits between your microphone/speaker and the OS as a virtual device, so it works with Zoom, Meet, Teams, Discord and everything else.',
      },
      {
        question: 'Does it also clean the other person\'s audio?',
        answer: 'Yes — it cancels noise on incoming audio too, so you hear others clearly even when their environment is loud.',
      },
    ],
  },
  'fireflies-ai': {
    keyFeatures: [
      'Auto-joins and records meetings across Zoom, Meet, Teams and more',
      'Transcription plus AI summaries, action items and outlines',
      'Conversation intelligence: talk time, sentiment, topic trackers',
      'Ask Fred: chat with your meeting archive like a knowledge base',
      'Deep integrations: CRMs, Slack, Notion, Zapier workflows',
    ],
    bestFor: [
      'Sales teams logging calls and coaching with conversation analytics',
      'Recruiters reviewing and sharing interview highlights',
      'Teams building searchable archives of every conversation',
      'Managers tracking topics and commitments across many meetings',
    ],
    pricingDetails: 'Free tier with limited transcription credits and storage. Pro ~$18/user/month, Business ~$29/user/month for unlimited transcription, analytics and integrations; Enterprise ~$39 for controls.',
    verdict: 'Meeting notes plus conversation intelligence. The analytics layer (talk-time, topics, sentiment) and rich integrations make it stronger than pure transcribers for revenue and recruiting teams.',
    faq: [
      {
        question: 'Fireflies vs Otter?',
        answer: 'Both transcribe and summarize well. Fireflies leans toward team analytics and CRM/integrations; Otter leans toward live transcription and simpler note-taking. Trial both on real calls.',
      },
      {
        question: 'Can it record in-person meetings?',
        answer: 'Yes — upload audio or record via the mobile app, though its main strength is auto-joining online meetings.',
      },
    ],
  },
  'removebg': {
    keyFeatures: [
      'One-click background removal with industry-leading edge quality',
      'Handles hair, fur and fine detail better than generic tools',
      'API plus plugins for Photoshop, Figma, and e-commerce platforms',
      'Bulk processing for product catalogs',
      'Replace backgrounds or make transparent PNGs instantly',
    ],
    bestFor: [
      'E-commerce sellers processing product photos at scale',
      'Designers needing fast, clean cutouts',
      'Marketers making profile pics, stickers and composites',
      'Developers embedding background removal via API',
    ],
    pricingDetails: 'Free previews at low resolution; free credit for 1 full-res image. Subscription from ~$9–13/month (40 credits) or pay-per-image credits — volume pricing drops cost per image significantly.',
    verdict: 'The focused specialist — still the cleanest background removal available, especially on hair and edges. If you remove backgrounds regularly it earns its keep; occasional users can survive on free-tier alternatives.',
    faq: [
      {
        question: 'Is remove.bg free?',
        answer: 'Free for low-res previews and a first full-res image. Regular HD downloads need credits via subscription or pay-as-you-go.',
      },
      {
        question: 'Can it process images in bulk?',
        answer: 'Yes — desktop app and API handle batches, which is why it is standard in e-commerce photo pipelines.',
      },
    ],
  },
  'topaz-labs': {
    keyFeatures: [
      'Photo AI: upscale, denoise and sharpen images with generative detail',
      'Video AI: upscale footage to 4K/8K, deblur, slow-mo and stabilize',
      'Recovers detail that genuinely was not in the original pixels',
      'Batch processing and plugins for Lightroom/Photoshop workflows',
      'Local processing — no upload, no subscription quota per image',
    ],
    bestFor: [
      'Photographers rescuing noisy, soft or low-res shots',
      'Video editors upscaling old footage for modern delivery',
      'Print professionals needing large-format resolution',
      'Archivists restoring and enhancing legacy media',
    ],
    pricingDetails: 'Perpetual licenses (buy once, own it) around $199 for Video AI, ~$99–199 for Photo AI depending on bundles/promos, with a year of updates included. No subscription required.',
    verdict: 'The gold standard for AI enhancement and upscaling. Nothing else recovers detail this convincingly — it is a professional tool with a professional price, but the perpetual license beats endless subscriptions for regular use.',
    faq: [
      {
        question: 'Topaz vs free upscalers?',
        answer: 'Free tools enlarge pixels; Topaz reconstructs detail. On seriously degraded images the difference is dramatic — it is the tool professionals reach for when quality matters.',
      },
      {
        question: 'Is it a subscription?',
        answer: 'No — perpetual licenses with a year of updates. You keep using the version you bought indefinitely.',
      },
    ],
  },
  'luminar-neo': {
    keyFeatures: [
      'AI sky replacement that handles reflections and relighting convincingly',
      'Relight AI, structure enhancement and portrait retouching tools',
      'Generative-style extensions: object removal, expand, noise reduction',
      'Layer-based editing with presets and creative looks',
      'Works standalone or as a Lightroom/Photoshop plugin',
    ],
    bestFor: [
      'Photographers wanting dramatic results with minimal masking work',
      'Hobbyists who find Photoshop overwhelming',
      'Landscape and portrait shooters using AI-assisted retouching',
      'Editors wanting a fun, effects-forward workflow',
    ],
    pricingDetails: 'Perpetual license ~$99–149 depending on promos; subscription ~$89–119/year adds continuous updates and the full extensions pack. Plugins and bundles vary.',
    verdict: 'Photoshop power without Photoshop pain — sky swaps and relighting that used to take an hour take a minute. Purists may find it effect-heavy, but for enthusiasts it is the most enjoyable way to ambitious edits.',
    faq: [
      {
        question: 'Luminar Neo vs Photoshop?',
        answer: 'Neo is faster for AI-driven creative edits (sky, relight, retouch) and far easier to learn; Photoshop remains deeper for compositing, precision and professional workflows.',
      },
      {
        question: 'Subscription or one-time?',
        answer: 'Both options exist — perpetual license for a fixed version, or subscription for continuous updates and all extensions.',
      },
    ],
  },
};
