import type { ToolDetails } from '../tool-details';

export const detailsPart8: Record<string, ToolDetails> = {
  'spline-ai': {
    keyFeatures: [
      'AI generation inside a real browser-based 3D design tool',
      'Text-to-3D objects, scenes and textures from prompts',
      'Full 3D editor: model, animate and add interactions without installs',
      'Export to web embeds, React components and native apps',
      'Real-time collaboration like Figma, but for 3D',
    ],
    bestFor: [
      'Web designers adding 3D elements and interactions to sites',
      'Product designers prototyping 3D without learning Blender',
      'Developers embedding interactive 3D in React/web projects',
      'Creators who want AI-assisted 3D with manual control afterward',
    ],
    pricingDetails: 'Free tier for basic projects. Paid plans ~$9–24/month (annual billing) unlock AI features, more scenes, team collaboration and export options.',
    verdict: 'The friendliest way into interactive 3D on the web. AI generation accelerates starting points inside what is already the most approachable 3D editor — serious modelers still need dedicated tools for complex assets.',
    faq: [
      {
        question: 'Can Spline replace Blender?',
        answer: 'For web-focused interactive 3D, often yes — it is far easier. For heavy modeling, sculpting or game-asset pipelines, Blender (free) remains deeper.',
      },
      {
        question: 'Can I embed Spline scenes in my website?',
        answer: 'Yes — embeds and a React component/runtime are core features, which is why it is popular for interactive landing pages.',
      },
    ],
  },
  'kaedim': {
    keyFeatures: [
      'Turns 2D concept art into game-ready 3D models',
      'AI generation plus human QA pass for production quality',
      'Outputs textured, topology-aware meshes usable in real engines',
      'Built for studio pipelines: consistent style across asset sets',
      'Integrates with Unity, Unreal and standard 3D workflows',
    ],
    bestFor: [
      'Game studios accelerating asset production from concept art',
      'Indie devs needing 3D models without a modeling team',
      'Art teams converting 2D pipelines to 3D output',
      'Studios wanting AI speed with QA-checked quality',
    ],
    pricingDetails: 'Aimed at professional pipelines — plans historically start around several hundred dollars/month for credits and scale to studio/enterprise pricing. Not a hobbyist tool.',
    verdict: 'Production-grade concept-to-3D with a human quality layer that pure AI generators lack. The pricing reflects its studio audience — hobbyists should start with Meshy or Spline instead.',
    faq: [
      {
        question: 'Does Kaedim output game-ready meshes?',
        answer: 'Yes — models come with workable topology and textures suitable for engines, which is its main advantage over raw AI mesh generators that produce messy geometry.',
      },
      {
        question: 'Is there a free tier?',
        answer: 'No meaningful free tier — it targets professional studios, with pricing to match. Try Meshy for free experimentation.',
      },
    ],
  },
  'meshy': {
    keyFeatures: [
      'Text-to-3D and image-to-3D generation in under a minute',
      'AI texturing and PBR material generation for existing meshes',
      'Multiple art styles: realistic, stylized, low-poly, voxel',
      'API for generating 3D assets programmatically in your app',
      'Export to standard formats (FBX, OBJ, GLB, USDZ) for engines and AR',
    ],
    bestFor: [
      'Game devs and indie creators prototyping 3D assets fast',
      'AR/VR builders needing quick model generation',
      'Hobbyists who want 3D results without modeling skills',
      'Developers generating 3D content inside their products',
    ],
    pricingDetails: 'Free tier with monthly credits covering regular experimentation. Pro ~$20/month, higher tiers for volume, API usage and commercial features.',
    verdict: 'The most accessible AI 3D generator — genuinely useful output fast, with a friendly free tier. Meshes are better for prototyping and stylized assets than hero production models, but the pace of improvement is rapid.',
    faq: [
      {
        question: 'Are Meshy models usable in Unity/Unreal?',
        answer: 'Yes — standard exports (FBX/GLB/OBJ) drop into engines. Expect some cleanup for production use; prototypes and stylized assets often work as-is.',
      },
      {
        question: 'Meshy vs Kaedim?',
        answer: 'Meshy is fast, cheap and self-serve — great for prototyping; Kaedim adds human QA and pipeline consistency for studios at studio prices.',
      },
    ],
  },
  'alpha3d': {
    keyFeatures: [
      'Text-to-3D and 2D-image-to-3D generation for game and AR assets',
      'Optimized for mobile/AR: lightweight models ready for real-time use',
      'Batch generation for producing asset libraries at scale',
      'Developer API and integrations for apps and game engines',
      'Community asset library to reuse generations',
    ],
    bestFor: [
      'Mobile game and AR developers needing lightweight assets',
      'Studios generating large asset libraries on a budget',
      'Non-modelers producing usable 3D content quickly',
      'Teams embedding 3D generation into apps via API',
    ],
    pricingDetails: 'Free tier lets you generate a limited number of models. Paid plans start around ~$15–30/month for more generations and commercial use; API and enterprise pricing for volume.',
    verdict: 'A practical 3D asset generator aimed at real-time/mobile use where polygon budgets matter. Quality is functional rather than AAA — good for populating worlds fast, less for showcase assets.',
    faq: [
      {
        question: 'Alpha3D vs Meshy?',
        answer: 'Similar generators. Alpha3D emphasizes mobile/AR-ready lightweight models and batch pipelines; Meshy has a bigger community and polish. Try both free tiers on your asset types.',
      },
      {
        question: 'Are the models AR-ready?',
        answer: 'That is the focus — USDZ/GLB exports and optimized geometry target mobile AR and real-time engines specifically.',
      },
    ],
  },
  'khan-academy-ai': {
    keyFeatures: [
      'Khanmigo: Socratic AI tutor that guides rather than answers',
      'Works across Khan Academy\'s full math/science/humanities content',
      'Teacher tools: lesson planning, rubrics, differentiation, progress tracking',
      'Writing coach gives feedback on drafts without writing for the student',
      'Debates and interactive activities that make learning conversational',
    ],
    bestFor: [
      'Students who want a patient tutor, not an answer machine',
      'Teachers saving time on planning and feedback',
      'Parents supporting kids\' learning safely',
      'Self-learners working through Khan Academy courses',
    ],
    pricingDetails: 'Free for teachers; learners/parents pay a low subscription (~$4/month or ~$44/year) — deliberately priced to stay accessible as a nonprofit.',
    verdict: 'The most educationally thoughtful AI tutor — designed to develop understanding rather than hand over answers, backed by real curriculum. At nonprofit pricing it is the easiest recommendation in this whole directory.',
    faq: [
      {
        question: 'Is Khanmigo free?',
        answer: 'Free for teachers. Students and parents pay a small subscription (~$4/month) — Khan Academy prices it for accessibility as a nonprofit.',
      },
      {
        question: 'Does Khanmigo just give students answers?',
        answer: 'No — it is deliberately Socratic, guiding with questions and hints. That design choice is its main advantage over asking ChatGPT for homework help.',
      },
    ],
  },
  'duolingo-max': {
    keyFeatures: [
      'Explain My Answer: AI explains why your response was right or wrong',
      'Roleplay: practice real-world conversations with AI characters',
      'Video call practice with Lily (AI character) on newer tiers',
      'Built on GPT-4-class models tuned for language pedagogy',
      'Everything in Super Duolingo plus the AI features',
    ],
    bestFor: [
      'Language learners who want conversation practice without a human tutor',
      'Duolingo users frustrated by unexplained mistakes',
      'Learners who freeze in real conversations and need low-pressure practice',
      'Committed learners already paying for Super',
    ],
    pricingDetails: 'Tier above Super Duolingo — roughly $30/month or ~$168/year (varies by region). Super without AI is about half that, so you are paying ~$10+/month for the AI features.',
    verdict: 'A smart upgrade to a proven learning system — Explain My Answer fixes Duolingo\'s biggest weakness and Roleplay adds the speaking practice the app always lacked. Worth it for serious learners; casual users are fine on free.',
    faq: [
      {
        question: 'Is Duolingo Max worth it over Super?',
        answer: 'If you will actually use conversation practice and want explanations for mistakes, yes. If you just want ad-free lessons, Super is enough.',
      },
      {
        question: 'Can AI conversation practice replace a tutor?',
        answer: 'It is excellent low-pressure practice, but human conversation remains the gold standard — think of Max as unlimited tutoring reps between real conversations.',
      },
    ],
  },
  'quizlet-ai': {
    keyFeatures: [
      'Magic Notes transforms your notes/lectures into flashcards and tests automatically',
      'AI tutor Q-Chat quizzes you conversationally',
      'Practice tests auto-generated at your difficulty level',
      'Famous flashcard ecosystem: hundreds of millions of existing sets',
      'Memory-based study scheduling (spaced repetition)',
    ],
    bestFor: [
      'Students cramming with spaced-repetition flashcards',
      'Anyone converting lecture notes into study materials fast',
      'Test-prep students needing practice exams',
      'Learners who want proven study mechanics plus AI speed',
    ],
    pricingDetails: 'Free tier covers core flashcards with ads/limits. Quizlet Plus ~$36/year removes ads, unlocks offline study and the full AI features — very affordable for students.',
    verdict: 'A proven study tool made faster by AI — auto-generating cards from notes removes the tedious part of flashcard studying. The massive existing library means your course material probably already exists.',
    faq: [
      {
        question: 'Is Quizlet still free?',
        answer: 'Core flashcards and study modes are free with limits/ads. Plus (~$36/year) adds offline, no ads and full AI features like Magic Notes.',
      },
      {
        question: 'Quizlet vs Anki?',
        answer: 'Anki is more powerful and free but has a steep learning curve; Quizlet is friendlier with better content discovery and AI generation. Casual students pick Quizlet, med students pick Anki.',
      },
    ],
  },
  'cognii': {
    keyFeatures: [
      'Virtual learning assistant that evaluates open-ended written answers',
      'Socratic tutoring conversations that probe understanding',
      'Assesses essays and short answers, not just multiple choice',
      'Personalized feedback and adaptive learning paths',
      'B2B focus: integrates into educational platforms and publishers',
    ],
    bestFor: [
      'Education companies adding intelligent tutoring to their platforms',
      'Institutions assessing open-response work at scale',
      'Corporate training programs needing real comprehension checks',
      'Edtech products wanting an AI tutoring engine',
    ],
    pricingDetails: 'Enterprise/B2B pricing through partnerships with educational institutions and publishers — not a consumer app you subscribe to individually. Contact sales for implementation.',
    verdict: 'Serious pedagogical AI focused on assessment of open-ended answers — a harder problem than chat. It sells to institutions rather than students, which is why you have likely used it inside another product without knowing.',
    faq: [
      {
        question: 'Can students use Cognii directly?',
        answer: 'Usually not — Cognii licenses its technology to educational platforms and institutions, so you encounter it inside other products.',
      },
      {
        question: 'What makes Cognii different from a chatbot tutor?',
        answer: 'Its focus on evaluating and giving feedback on free-form written responses — grading reasoning, not matching keywords.',
      },
    ],
  },
};
