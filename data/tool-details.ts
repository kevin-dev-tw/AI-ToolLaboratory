import { detailsPart1 } from './details/part-01';
import { detailsPart2 } from './details/part-02';
import { detailsPart3 } from './details/part-03';
import { detailsPart4 } from './details/part-04';
import { detailsPart5 } from './details/part-05';
import { detailsPart6 } from './details/part-06';
import { detailsPart7 } from './details/part-07';
import { detailsPart8 } from './details/part-08';
import { detailsPart9 } from './details/part-09';

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolDetails {
  keyFeatures: string[];
  bestFor: string[];
  pricingDetails: string;
  verdict: string;
  faq: ToolFAQ[];
}

const baseToolDetails: Record<string, ToolDetails> = {
  'chatgpt': {
    keyFeatures: [
      'Conversational interface powered by GPT-4-class models with strong reasoning',
      'Custom GPTs let you build specialized assistants with instructions, knowledge files and actions',
      'Advanced data analysis: upload CSVs and spreadsheets for charts, cleaning and insights',
      'Image generation via DALL·E and multimodal input (images, voice, files)',
      'Memory and web browsing for up-to-date, personalized answers',
    ],
    bestFor: [
      'Professionals drafting emails, reports and documentation',
      'Developers who want code explanations, debugging help and boilerplate',
      'Students and researchers summarizing complex material',
      'Teams needing a general-purpose assistant rather than a niche tool',
    ],
    pricingDetails: 'Free tier with limited model access. ChatGPT Plus is $20/month for priority access to flagship models, higher limits and advanced features. Team and Enterprise plans add shared workspaces and admin controls.',
    verdict: 'The most versatile AI assistant on the market and the safest default pick. It is rarely the absolute best at any single niche task, but it is good at almost everything and the ecosystem of Custom GPTs and integrations is unmatched.',
    faq: [
      {
        question: 'Is the free version of ChatGPT good enough?',
        answer: 'For casual use, yes. The free tier handles everyday writing and Q&A well. Heavy users hit rate limits quickly, and the Plus plan unlocks the strongest models, larger file uploads and features like advanced data analysis.',
      },
      {
        question: 'Can ChatGPT replace Google search?',
        answer: 'Partially. With browsing enabled it can pull current information and cite sources, but for research you should still verify key facts. Tools like Perplexity are better when you primarily want sourced answers.',
      },
    ],
  },
  'claude': {
    keyFeatures: [
      'Best-in-class long document analysis with a 200K-token context window',
      'Nuanced, careful writing style that follows complex instructions closely',
      'Artifacts: generates and iterates on documents, code and simple apps in a side panel',
      'Projects feature organizes chats with persistent knowledge bases',
      'Strong coding ability, especially for refactoring and explaining unfamiliar codebases',
    ],
    bestFor: [
      'Analysts and lawyers reviewing long contracts, papers or transcripts',
      'Writers who want a thoughtful collaborator rather than a content mill',
      'Developers working with large codebases that exceed other models\' context',
      'Teams that value accuracy and reduced hallucination over flashy features',
    ],
    pricingDetails: 'Free tier with daily message limits on the flagship model. Claude Pro is $20/month for roughly 5x usage and priority access. Team and Enterprise plans add collaboration features and higher limits.',
    verdict: 'The strongest choice for long documents and careful writing. Claude consistently produces more considered, less generic output than rivals, and the huge context window makes it ideal for analyzing entire books or codebases in one pass.',
    faq: [
      {
        question: 'Claude vs ChatGPT: which should I choose?',
        answer: 'Pick Claude for long-document analysis, nuanced writing and code quality. Pick ChatGPT for its broader ecosystem, image generation and Custom GPTs. Many professionals use both: Claude for deep work, ChatGPT for quick tasks.',
      },
      {
        question: 'Does Claude have a free plan?',
        answer: 'Yes, with daily message caps that reset periodically. It uses the same flagship model as paid plans, so quality is identical — you just get fewer messages.',
      },
    ],
  },
  'gemini': {
    keyFeatures: [
      'Deep integration with Google Workspace: summarize emails, draft in Docs, analyze Sheets',
      'Real-time access to Google Search for current information',
      'Very large context window (up to 1M+ tokens on advanced tiers)',
      'Multimodal from the ground up: text, images, audio and video understanding',
      'Free tier is unusually generous compared to competitors',
    ],
    bestFor: [
      'Google Workspace users who want AI inside Gmail, Docs and Sheets',
      'Researchers who need current, search-grounded answers',
      'Users processing extremely long videos or documents',
      'Budget-conscious users wanting a capable free assistant',
    ],
    pricingDetails: 'Capable free tier. Gemini Advanced (via Google One AI Premium) is about $20/month and bundles 2TB storage plus Workspace integration. Business and Enterprise tiers add it to Workspace subscriptions.',
    verdict: 'The obvious pick if your life runs on Google. Raw model quality has caught up with the leaders, the free tier is generous, and Workspace integration means the AI meets you where you already work.',
    faq: [
      {
        question: 'Is Gemini better than ChatGPT?',
        answer: 'They are close in capability. Gemini wins on Google integration, context length and free-tier generosity; ChatGPT wins on ecosystem, custom assistants and third-party integrations.',
      },
      {
        question: 'Can Gemini read my Google Docs and emails?',
        answer: 'With the Workspace extension enabled, yes — it can summarize threads, find information and draft content. You control which extensions are active.',
      },
    ],
  },
  'midjourney': {
    keyFeatures: [
      'Consistently produces the most aesthetically refined AI images available',
      'Strong artistic style control via parameters, style references and moodboards',
      'Web editor with inpainting, outpainting, pan and zoom expansion',
      'Character reference keeps faces consistent across generations',
      'Fast iteration: four variations per prompt with upscale and remix options',
    ],
    bestFor: [
      'Designers and artists creating concept art, mood boards and illustrations',
      'Marketers needing striking hero images and ad creatives',
      'Game and film teams prototyping visual directions',
      'Anyone who prioritizes image quality over granular control',
    ],
    pricingDetails: 'No free tier. Basic plan starts at $10/month with limited fast generations, Standard at $30/month adds relaxed mode for unlimited slower generations. Pro ($60) and Mega ($120) add stealth mode and more GPU time.',
    verdict: 'Still the quality king for AI imagery. If the goal is beautiful, art-directed images rather than pixel-perfect prompt adherence, Midjourney remains the benchmark — the lack of a free tier is the main barrier.',
    faq: [
      {
        question: 'Do I still need Discord to use Midjourney?',
        answer: 'No. The web app now supports the full workflow and is the primary interface for most users. Discord generation still works but is no longer required.',
      },
      {
        question: 'Can I use Midjourney images commercially?',
        answer: 'Yes, on any paid plan you own the images you generate, with one caveat: companies earning over $1M/year must subscribe to Pro or Mega for commercial rights.',
      },
    ],
  },
  'stable-diffusion': {
    keyFeatures: [
      'Open-source weights: run locally, fine-tune and modify without restrictions',
      'Massive ecosystem of community models, LoRAs and ControlNet extensions',
      'Full control via tools like ComfyUI, Automatic1111 and Forge',
      'No per-image cost when self-hosted — only your GPU limits you',
      'Supports custom training on your own style or products',
    ],
    bestFor: [
      'Technical users who want full control and privacy (local generation)',
      'Studios needing custom models trained on proprietary art styles',
      'Developers embedding image generation into their own products',
      'Hobbyists who enjoy tinkering with the largest open model ecosystem',
    ],
    pricingDetails: 'The models themselves are free and open source. Costs come from your hardware (a decent GPU) or hosted services. Hosted APIs typically charge per image, usually fractions of a cent to a few cents each.',
    verdict: 'The choice for control and ownership. Quality out of the box trails Midjourney, but nothing else lets you fine-tune on your own data, run offline and integrate anywhere. Requires real technical effort to get the best from it.',
    faq: [
      {
        question: 'What hardware do I need to run Stable Diffusion locally?',
        answer: 'A GPU with at least 8GB VRAM is comfortable for SDXL-class models; 12GB+ is better for training and larger models. CPU generation is possible but very slow.',
      },
      {
        question: 'Is Stable Diffusion really free?',
        answer: 'The model weights are open and free to use commercially under Stability AI\'s community license (with revenue-based tiers for large companies). You pay only for compute.',
      },
    ],
  },
  'dall-e': {
    keyFeatures: [
      'Excellent prompt adherence: renders what you describe, including text in images',
      'Built directly into ChatGPT — describe edits conversationally',
      'Strong at literal interpretations and unusual concept combinations',
      'Built-in content policy guardrails and provenance metadata',
      'API access for embedding generation in your own apps',
    ],
    bestFor: [
      'ChatGPT users who want image generation without another subscription',
      'Marketers needing quick visuals with readable text elements',
      'Casual users who prefer describing images in plain language',
      'Developers using the OpenAI API for programmatic image generation',
    ],
    pricingDetails: 'Included with ChatGPT Plus ($20/month) with daily limits, limited free access via ChatGPT and Bing Image Creator. API pricing is per image, roughly $0.04–$0.12 depending on size and quality.',
    verdict: 'The most convenient way to generate images if you already live in ChatGPT. It follows prompts more literally than Midjourney and handles text-in-image better, though the aesthetic ceiling is lower for artistic work.',
    faq: [
      {
        question: 'Is DALL·E 3 free?',
        answer: 'Limited free generations are available through ChatGPT\'s free tier and Microsoft\'s Bing Image Creator. Reliable, higher-volume use requires ChatGPT Plus or the API.',
      },
      {
        question: 'DALL·E vs Midjourney: which is better?',
        answer: 'DALL·E 3 follows instructions more literally and integrates with ChatGPT; Midjourney produces more polished, artistic results. For precise briefs pick DALL·E, for beauty pick Midjourney.',
      },
    ],
  },
  'leonardo-ai': {
    keyFeatures: [
      'Multiple fine-tuned models for realistic, anime, concept art and product styles',
      'Canvas editor with inpainting, outpainting and real-time generation',
      'Custom model training on your own image sets',
      'Motion feature turns still images into short animations',
      'API and team features aimed at production pipelines',
    ],
    bestFor: [
      'Game studios generating consistent asset sets and concept art',
      'E-commerce teams producing product and lifestyle imagery',
      'Creators who want Midjourney-adjacent quality with more control',
      'Teams needing a shared, API-driven generation pipeline',
    ],
    pricingDetails: 'Free tier gives a daily token allowance (about 150 tokens). Paid plans start around $10–12/month for more tokens and features, scaling to ~$48/month for studios. API access billed separately by usage.',
    verdict: 'The most production-oriented image generator. It trades a bit of Midjourney\'s magic for control: multiple models, fine-tuning, canvas editing and an API make it the better pick for teams shipping real work.',
    faq: [
      {
        question: 'Is Leonardo AI free to use?',
        answer: 'Yes, the free tier refills daily tokens that cover a modest amount of generations. Heavy use, private mode and custom model training require a paid plan.',
      },
      {
        question: 'Can I train Leonardo on my own art style?',
        answer: 'Yes — custom model training is a headline feature. Upload a consistent image set and Leonardo fine-tunes a model you can reuse across generations.',
      },
    ],
  },
};

export const toolDetails: Record<string, ToolDetails> = {
  ...baseToolDetails,
  ...detailsPart1,
  ...detailsPart2,
  ...detailsPart3,
  ...detailsPart4,
  ...detailsPart5,
  ...detailsPart6,
  ...detailsPart7,
  ...detailsPart8,
  ...detailsPart9,
};

export function getToolDetails(id: string): ToolDetails | undefined {
  return toolDetails[id];
}
