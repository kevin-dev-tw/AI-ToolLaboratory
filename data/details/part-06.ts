import type { ToolDetails } from '../tool-details';

export const detailsPart6: Record<string, ToolDetails> = {
  'cleanup-pictures': {
    keyFeatures: [
      'Brush over unwanted objects and AI removes them, reconstructing the background',
      'Handles people, text, wires, watermarks and blemishes',
      'Simple web interface — no install, no learning curve',
      'Background removal and image enhancement extras',
      'API for integrating cleanup into apps and workflows',
    ],
    bestFor: [
      'Anyone removing photobombers, objects or text from photos',
      'Real estate and e-commerce teams cleaning product shots',
      'Social media managers polishing images quickly',
      'Users who want results without Photoshop skills',
    ],
    pricingDetails: 'Free tier processes images at capped resolution (720p). Pro ~$3–7/month (billed annually/monthly) unlocks unlimited size, high-res output and API credits — very affordable.',
    verdict: 'A tiny tool that does its one job superbly and cheaply. For quick object removal it is faster than opening Photoshop — resolution limits on the free tier are the only real catch.',
    faq: [
      {
        question: 'Is Cleanup.pictures free?',
        answer: 'Free for unlimited images up to 720p resolution. Full-resolution and commercial-quality output needs the inexpensive Pro plan.',
      },
      {
        question: 'Can it remove people from photos?',
        answer: 'Yes — people removal is one of its most common uses. Paint over the person and the AI fills in plausible background.',
      },
    ],
  },
  'photoshop-ai': {
    keyFeatures: [
      'Generative Fill: add, remove or transform image regions with text prompts',
      'Generative Expand extends images beyond their borders seamlessly',
      'Firefly-powered — trained on licensed content, commercially safe',
      'All the depth of Photoshop: layers, masks, compositing, retouching',
      'Text-to-image directly inside the canvas',
    ],
    bestFor: [
      'Professional photographers and retouchers',
      'Designers compositing and extending images for campaigns',
      'Agencies needing commercially safe generative editing',
      'Anyone who wants AI inside a full-precision editor',
    ],
    pricingDetails: 'No free tier beyond trial. Photography plan ~$20–23/month bundles Photoshop with Lightroom and generative credits; single-app ~$23/month. Credit allotments depend on plan.',
    verdict: 'The professional standard, now meaningfully AI-powered. Generative Fill inside a real compositing workflow is unmatched for control — you pay for the whole Photoshop package, but pros were paying anyway.',
    faq: [
      {
        question: 'Is Generative Fill safe for client work?',
        answer: 'Yes — it runs on Firefly, trained on licensed and public-domain content, making it one of the most commercially safe generative tools available.',
      },
      {
        question: 'Can I use Photoshop AI features without knowing Photoshop?',
        answer: 'Generative Fill itself is simple, but you are buying a deep professional editor — casual users get better value from Canva or Cleanup.pictures.',
      },
    ],
  },
  'suno-ai': {
    keyFeatures: [
      'Generates complete songs — vocals, lyrics, instrumentation — from a prompt',
      'Write your own lyrics or let it compose them',
      'Covers, personae and style blending across genres',
      'Extend, remaster and edit generated tracks',
      'Songs up to several minutes with real song structure (verses, chorus, bridge)',
    ],
    bestFor: [
      'Creators wanting full songs with vocals, not just instrumentals',
      'Songwriters prototyping melodies and arrangements',
      'Content creators needing original music quickly',
      'Anyone curious how far AI music has come — it is startling',
    ],
    pricingDetails: 'Free tier ~50 credits/day (about 10 songs, non-commercial). Pro ~$10/month and Premier ~$30/month add commercial rights, more credits and priority generation.',
    verdict: 'The most impressive AI music generator for complete songs. Hearing coherent vocals and structure from a text prompt still feels unreal. Licensing note: commercial rights require a paid plan, and the legal landscape around AI music is still evolving.',
    faq: [
      {
        question: 'Can I monetize Suno songs?',
        answer: 'On paid plans you get commercial usage rights to your generations. Free-tier songs are for non-commercial use. Note the broader copyright landscape for AI music is still being litigated.',
      },
      {
        question: 'Suno vs Udio?',
        answer: 'The two leaders in AI song generation. Suno is often praised for vocals and ease; Udio for fidelity and control. Try both free tiers — preference is genre-dependent.',
      },
    ],
  },
  'mubert': {
    keyFeatures: [
      'Generative music streams rendered in real time from millions of samples',
      'Text-to-music: describe a mood, get a track',
      'API for apps, games and products needing adaptive soundtracks',
      'Mubert Studio lets artists contribute samples and earn',
      'Infinite royalty-free streams by mood, genre and activity',
    ],
    bestFor: [
      'App and game developers needing adaptive, generated soundtracks',
      'Content creators wanting endless royalty-free background music',
      'Brands and streams needing continuous mood music',
      'Products embedding generative audio via API',
    ],
    pricingDetails: 'Free tier with watermarked/attribution use for casual listening. Creator/Pro plans ~$14–40/month for commercial licensing; API pricing scales with usage for products.',
    verdict: 'Different approach to AI music — a generative engine for functional, adaptive background audio rather than finished songs. For apps, streams and ambient use it is excellent; for songs with soul, look elsewhere.',
    faq: [
      {
        question: 'Is Mubert music royalty-free?',
        answer: 'Yes, paid plans license tracks for commercial use in videos, apps and streams — that is its core value proposition.',
      },
      {
        question: 'Mubert vs Suno?',
        answer: 'Suno composes structured songs with vocals; Mubert generates continuous adaptive instrumental music, better for background and interactive use.',
      },
    ],
  },
  'aiva': {
    keyFeatures: [
      'Composes emotional, orchestral and cinematic scores from parameters',
      'Choose style, instrumentation, tempo and structure — then arrange in an editor',
      'Trained on classical and film-score traditions',
      'MIDI export for further work in a DAW',
      'Used for games, films and commercial soundtracks',
    ],
    bestFor: [
      'Composers wanting AI-generated starting points for scores',
      'Game and film teams needing orchestral-style mockups fast',
      'Musicians who want editable MIDI output, not just audio',
      'Media producers licensing cinematic background music',
    ],
    pricingDetails: 'Free tier for non-commercial use with attribution. Standard ~€15/month, Pro ~€49/month for commercial copyright ownership and high-quality stems/MIDI export.',
    verdict: 'The serious composer\'s AI — strongest in orchestral and cinematic territory, with MIDI export that fits real workflows. Less about instant pop songs, more about usable score material.',
    faq: [
      {
        question: 'Who owns music made with AIVA?',
        answer: 'On the Pro plan you own the copyright to your compositions; lower tiers license usage with restrictions/attribution.',
      },
      {
        question: 'Can I edit AIVA compositions in my DAW?',
        answer: 'Yes — MIDI export is a key feature, letting you take generated scores into Logic, Ableton or Cubase for real production.',
      },
    ],
  },
  'soundraw': {
    keyFeatures: [
      'Generates royalty-free tracks you shape by genre, mood, length and energy',
      'Section-level editing: adjust intensity, instrumentation per segment',
      'Customize structure to fit video timing exactly',
      'Unlimited variations until the track fits',
      'Built for creators: licensing designed for YouTube, ads and content',
    ],
    bestFor: [
      'YouTubers and video creators needing timed background music',
      'Podcasters and streamers wanting consistent, safe audio',
      'Marketers scoring ads to exact durations',
      'Creators who want control over structure, not just prompts',
    ],
    pricingDetails: 'Free tier to preview and experiment (no downloads/licensing). Creator ~$17/month, Pro higher, with unlimited downloads and commercial licensing for content and ads.',
    verdict: 'The practical pick for video background music — less about AI novelty, more about getting a correctly-timed, correctly-licensed track fast. Section editing to fit your edit is the real killer feature.',
    faq: [
      {
        question: 'Is Soundraw safe for monetized YouTube?',
        answer: 'Yes — paid plans license the music for monetized content, which is exactly what the platform is built for.',
      },
      {
        question: 'Can I make the track fit my video length?',
        answer: 'Yes — set the duration and edit energy per section (intro, build, climax) so the music matches your cut. This is its standout feature.',
      },
    ],
  },
  'boomy': {
    keyFeatures: [
      'Create full songs in seconds by picking a style — zero skill needed',
      'Customize vocals, instrumentation and structure after generation',
      'Release tracks to Spotify, Apple Music and earn royalties',
      'Community and discovery features around user-created songs',
      'Lowest barrier to entry in AI music',
    ],
    bestFor: [
      'Complete beginners curious about making music',
      'Creators who want to publish AI tracks to streaming platforms',
      'Casual users experimenting with song ideas',
      'Social creators making quick custom sounds',
    ],
    pricingDetails: 'Free tier for creating and experimenting. Creator ~$10/month, Pro ~$30/month add commercial licensing, more saves and release submissions to streaming platforms.',
    verdict: 'The most accessible AI music toy — instant songs and a path to actual streaming release is genuinely fun. Musical quality is more novelty than professional, but for experimentation and publishing experiments it delivers.',
    faq: [
      {
        question: 'Can Boomy really put my songs on Spotify?',
        answer: 'Yes — its distribution feature submits your tracks to streaming services, and you can earn royalties on streams.',
      },
      {
        question: 'Boomy vs Suno?',
        answer: 'Suno produces more polished, vocal-driven songs; Boomy is faster and simpler with a built-in path to streaming distribution. Different audiences.',
      },
    ],
  },
  'deepl': {
    keyFeatures: [
      'Widely regarded as the most natural-sounding machine translation',
      'DeepL Write improves style, tone and grammar in your target language',
      'Document translation preserving formatting (Word, PPT, PDF)',
      'Glossary control for brand and technical terminology',
      'API powering translation in other products',
    ],
    bestFor: [
      'Professionals translating business documents with nuance',
      'Teams needing consistent terminology across languages',
      'Non-native speakers polishing professional writing',
      'Developers embedding high-quality translation via API',
    ],
    pricingDetails: 'Free tier with text limits (~3,000 chars/request) and limited docs. Pro from ~$10/month (Starter) to ~$35+/month (Advanced/Ultimate) for unlimited text, glossary and more documents; API billed per character.',
    verdict: 'The quality benchmark for machine translation — consistently more natural than Google Translate on European languages especially. DeepL Write is a quiet bonus for non-native professionals.',
    faq: [
      {
        question: 'DeepL vs Google Translate?',
        answer: 'DeepL generally produces more natural, nuanced output — especially for European languages and professional text. Google covers more languages and is free at higher volumes.',
      },
      {
        question: 'Is DeepL free?',
        answer: 'Yes, with character and document limits. Pro removes the caps and adds glossary, formal/informal tone and unlimited docs.',
      },
    ],
  },
};
