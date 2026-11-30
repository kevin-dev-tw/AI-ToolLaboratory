import type { ToolDetails } from '../tool-details';

export const detailsPart2: Record<string, ToolDetails> = {
  'heygen': {
    keyFeatures: [
      'Photorealistic AI avatars that lip-sync to your script in 175+ languages',
      'Video translation that re-dubs your own voice and face into other languages',
      'Custom avatar creation from a short recording of yourself',
      'Interactive avatars for real-time conversational experiences',
      'Templates, stock media and a simple timeline editor',
    ],
    bestFor: [
      'Businesses producing training, onboarding and explainer videos',
      'Marketing teams localizing spokesperson videos at scale',
      'Creators who want a talking-head presence without filming',
      'Sales teams sending personalized video outreach',
    ],
    pricingDetails: 'Free tier allows a few short videos per month with watermark. Creator plan around $29/month, Team ~$30/seat/month; custom Enterprise pricing for API access and interactive avatars.',
    verdict: 'The leader in AI avatar video. The translation feature — keeping your face and voice while changing language — is genuinely impressive. Uncanny moments still happen, but for business video at scale it is remarkably effective.',
    faq: [
      {
        question: 'Can HeyGen translate my existing videos?',
        answer: 'Yes — upload a video of yourself speaking and HeyGen re-dubs it into other languages, syncing your lips and cloning your voice. It is one of its most popular features.',
      },
      {
        question: 'Do avatars look realistic?',
        answer: 'The stock and custom avatars are among the most realistic available, especially in controlled talking-head framing. Fast movement and hand gestures can still reveal the illusion.',
      },
    ],
  },
  'synthesia': {
    keyFeatures: [
      '160+ diverse stock avatars plus custom personal avatars',
      'Text-to-video in 120+ languages with natural lip sync',
      'Slide-deck style editor: build scenes like PowerPoint with narration',
      'AI script assistant and document-to-video import',
      'Enterprise-grade: SSO, collaboration, brand kits, compliance controls',
    ],
    bestFor: [
      'Corporate L&D teams producing training videos at scale',
      'Companies converting docs and slide decks into video content',
      'Global organizations needing consistent multilingual comms',
      'Teams that need governance and brand control over generated video',
    ],
    pricingDetails: 'Limited free demo. Starter plan around $29/month for ~10 minutes of video; Creator ~$89/month; Enterprise custom pricing for unlimited minutes, custom avatars and compliance features.',
    verdict: 'The enterprise pick for avatar video. Synthesia is less playful than HeyGen but stronger on workflow: brand kits, review flows and compliance make it the safer choice for large organizations producing lots of training content.',
    faq: [
      {
        question: 'Synthesia vs HeyGen — which is better?',
        answer: 'Both lead the avatar space. HeyGen edges ahead on avatar realism and its self-serve translation feature; Synthesia is stronger on enterprise workflow, compliance and template-driven production.',
      },
      {
        question: 'How much video can I make per month?',
        answer: 'Plans are metered in minutes of generated video — Starter gives roughly 10 minutes/month, so plan your scripts carefully. Enterprise removes the caps.',
      },
    ],
  },
  'descript': {
    keyFeatures: [
      'Edit video and podcast audio by editing the transcript — delete words, delete footage',
      'Overdub: clone your voice to fix mistakes by typing',
      'Studio Sound removes noise and makes cheap mics sound professional',
      'Automatic filler-word removal (um, uh) in one click',
      'Screen recording, captions, multitrack editing and publishing',
    ],
    bestFor: [
      'Podcasters who want to edit audio like a document',
      'YouTubers and course creators cutting talking-head video fast',
      'Teams producing webinars, interviews and internal comms',
      'Non-editors who find timelines intimidating',
    ],
    pricingDetails: 'Free tier with limited transcription and export hours. Hobbyist ~$16/month, Creator ~$24/month, Business ~$50/month with more transcription hours, 4K export and team features.',
    verdict: 'A genuinely different way to edit. Transcript-based editing turns an hour of podcast cutting into minutes, and Studio Sound is almost magic. Power users still finish in a real NLE, but for spoken content nothing is faster.',
    faq: [
      {
        question: 'Can Descript replace Premiere or Audition?',
        answer: 'For dialogue-driven content (podcasts, interviews, tutorials) often yes. For complex visual editing, motion graphics or color grading you will still want a traditional editor.',
      },
      {
        question: 'How good is the voice cloning (Overdub)?',
        answer: 'Good enough to patch misspoken words convincingly in most cases. It requires training on your voice and works best for short fixes rather than long generated passages.',
      },
    ],
  },
  'luma-ai': {
    keyFeatures: [
      'Dream Machine: strong text-to-video and image-to-video generation',
      'Natural, fluid motion with good physics for its generation length',
      'Keyframes: define start and end frames to control transitions',
      'Extend clips and loop generations for longer sequences',
      'Also offers 3D capture (NeRF-based) from phone scans',
    ],
    bestFor: [
      'Creators wanting high-quality video generation with simple controls',
      'Artists animating still images and illustrations',
      'Filmmakers prototyping shots with start/end frame control',
      'Mobile users scanning real spaces and objects into 3D',
    ],
    pricingDetails: 'Free tier with limited generations per month. Paid plans start around $10/month (Standard) scaling to ~$100/month for high-volume, priority generation and commercial terms.',
    verdict: 'A top-tier video generator that punches above its weight on natural motion. The keyframe feature gives it a real directing edge for transitions. Queue times on lower tiers can be slow during peak demand.',
    faq: [
      {
        question: 'Luma vs Runway vs Sora?',
        answer: 'Luma excels at fluid motion and image-to-video animation; Runway offers more directing controls and editing tools; Sora leads on scene coherence. Many creators use more than one.',
      },
      {
        question: 'Can Luma animate my artwork?',
        answer: 'Yes — image-to-video is one of its strongest use cases. Upload a still and describe the motion; results on illustrations and photos are often excellent.',
      },
    ],
  },
  'elevenlabs': {
    keyFeatures: [
      'The most realistic AI voices available, with emotional range',
      'Voice cloning from as little as a minute of audio',
      'Text-to-speech, dubbing, voice changer and sound effects in one platform',
      '29+ languages with cross-lingual voice preservation',
      'Low-latency API powering countless apps, games and agents',
    ],
    bestFor: [
      'Audiobook and content creators needing human-grade narration',
      'Video producers dubbing content into multiple languages',
      'Developers building voice agents, apps and games',
      'Accessibility and voiceover work at scale',
    ],
    pricingDetails: 'Free tier ~10K credits/month (about 10 minutes of speech). Starter $5/month, Creator ~$22, Pro ~$99, Scale ~$330 — credits scale with characters generated. Enterprise and voice-clone licensing available.',
    verdict: 'The clear benchmark for AI voice quality — the default choice for narration, dubbing and voice agents. Pricing is credit-based so long-form audiobooks need math, but the realism is unmatched.',
    faq: [
      {
        question: 'How realistic is ElevenLabs really?',
        answer: 'Close enough that listeners routinely cannot tell. Long-form narration and emotional delivery are its strengths; occasional odd emphasis still happens on complex text.',
      },
      {
        question: 'Can I clone my own voice?',
        answer: 'Yes — instant cloning needs about a minute of clean audio; Professional Voice Cloning (higher fidelity) requires more material and verification that the voice is yours.',
      },
    ],
  },
  'murf-ai': {
    keyFeatures: [
      '120+ voices across 20+ languages aimed at business narration',
      'Studio-style editor: sync voiceover to slides and video timelines',
      'Voice cloning and voice-over-video dubbing',
      'Pronunciation, emphasis, pitch and pause controls per word',
      'Team collaboration, brand kits and enterprise options',
    ],
    bestFor: [
      'Corporate teams making e-learning and training narration',
      'Marketers producing product explainers and ads',
      'Course creators who want a simple studio workflow',
      'Teams needing collaboration features, not just an API',
    ],
    pricingDetails: 'Free tier to preview voices (limited, no downloads). Basic ~$19–29/month, Pro ~$26–39/month, Enterprise custom. Plans metered by voice-generation minutes per year.',
    verdict: 'A business-focused alternative to ElevenLabs. Raw voice realism is a step behind the leader, but the slide-synced studio workflow is genuinely convenient for e-learning and corporate video production.',
    faq: [
      {
        question: 'Murf vs ElevenLabs?',
        answer: 'ElevenLabs wins on sheer voice realism and its API; Murf wins on the built-in studio editor for syncing narration to presentations and video — pick based on workflow.',
      },
      {
        question: 'Can I use Murf voices commercially?',
        answer: 'Yes, paid plans include commercial usage rights for generated voiceovers — usable in monetized videos, ads and products.',
      },
    ],
  },
  'play-ht': {
    keyFeatures: [
      'Large voice library (800+) across 140+ languages and accents',
      'Instant and high-fidelity voice cloning',
      'Conversational and emotional voice styles for dialogue',
      'Real-time streaming API for voice agents and IVR',
      'Word-level editing: pronunciation library, pauses, multi-voice scripts',
    ],
    bestFor: [
      'Developers building real-time voice applications',
      'Publishers converting articles and books to audio',
      'Businesses needing many languages and accents on a budget',
      'Podcasters and YouTubers generating multi-character dialogue',
    ],
    pricingDetails: 'Free tier for testing with limited characters. Creator ~$39/month, Unlimited ~$99/month for heavier usage; pay-as-you-go API pricing and enterprise plans available.',
    verdict: 'A strong all-round TTS platform whose API and language coverage are the draw. Voice quality is close to the leaders and the real-time streaming API makes it popular for conversational agents.',
    faq: [
      {
        question: 'Is Play.ht good for real-time apps?',
        answer: 'Yes — its low-latency streaming API is designed for voice agents, IVR and live applications, which is where many developers choose it over studio-focused rivals.',
      },
      {
        question: 'How many languages does it support?',
        answer: '140+ languages and accents, one of the widest coverages in the category — a major advantage for multilingual products.',
      },
    ],
  },
  'resemble-ai': {
    keyFeatures: [
      'High-fidelity voice cloning including real-time speech-to-speech',
      'Emotion control: apply happy, sad, angry and more to generated speech',
      'Localize voices across 60+ languages while keeping identity',
      'Deepfake detection tool (Detect) and audio watermarking',
      'On-premises deployment for security-sensitive organizations',
    ],
    bestFor: [
      'Game studios and interactive apps needing dynamic character voices',
      'Enterprises wanting voice cloning with safety/detection tooling',
      'Contact centers building branded voice agents',
      'Teams needing on-prem or VPC deployment of voice AI',
    ],
    pricingDetails: 'Pay-as-you-go entry (~$0.006/second of audio) suits low volume; Pro and Enterprise plans (custom pricing) add real-time API, on-prem deployment and team features.',
    verdict: 'The voice platform for interactive and enterprise use cases. Speech-to-speech cloning and emotion control stand out, and its deepfake-detection work shows unusual attention to responsible deployment.',
    faq: [
      {
        question: 'What makes Resemble different from ElevenLabs?',
        answer: 'Its speech-to-speech mode (transform your performance into another voice) and real-time capabilities, plus enterprise options like on-prem deployment and deepfake detection.',
      },
      {
        question: 'Can Resemble clone a voice in real time?',
        answer: 'Yes — speech-to-speech conversion runs with very low latency, enabling live voice changing for games, streaming and agents.',
      },
    ],
  },
};
