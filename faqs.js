// FAQ array for OpenRouter bot
const faqs = [
  {
    q: "Why should I use OpenRouter?",
    a: "OpenRouter provides a unified API to access many leading LLMs with centralized billing, usage analytics, and improved uptime through provider fallbacks.",
  },
  {
    q: "How do I get started with OpenRouter?",
    a: "Create an account, add credits, then use the chat UI or generate API keys to start making API calls. Usage is billed per request based on model pricing.",
  },
  {
    q: "How do I get support?",
    a: "Technical questions can be asked in the OpenRouter Discord #help channel. Billing or account issues can be handled via email support.",
  },
  {
    q: "How do I get billed for my usage on OpenRouter?",
    a: "Billing is based on the number of tokens processed by the provider. Costs are deducted from your credit balance and visible in the Activity tab.",
  },
  {
    q: "What fees does OpenRouter charge?",
    a: "A 5.5% fee (minimum $0.80) is charged when purchasing credits. Model provider prices are passed through without markup. Crypto payments have a 5% fee.",
  },
  {
    q: "Is there a fee for using my own provider keys (BYOK)?",
    a: "The first 1 million BYOK requests per month are free. After that, a 5% fee based on the equivalent OpenRouter cost is charged.",
  },
  {
    q: "What LLM models does OpenRouter support?",
    a: "OpenRouter supports a wide range of models from major AI providers. The full list is available via the models browser or models API.",
  },
  {
    q: "How often are new models added?",
    a: "New models are added regularly as they become available, often through partnerships with AI labs.",
  },
  {
    q: "What are model variants?",
    a: "Model variants modify behavior. Static variants affect quality or context, while dynamic variants influence routing, speed, or availability.",
  },
  {
    q: "How can inference providers get listed on OpenRouter?",
    a: "Inference providers can review the provider requirements and contact OpenRouter to apply for listing.",
  },
  {
    q: "What latency can I expect from models?",
    a: "Latency varies by model and provider. Performance metrics are displayed on OpenRouter, and faster routing can be prioritized using variants like :nitro.",
  },
  {
    q: "How does provider fallback work?",
    a: "If a provider fails or is unavailable, OpenRouter automatically routes requests to another compatible provider.",
  },
  {
    q: "What authentication methods are supported?",
    a: "OpenRouter supports browser cookies, bearer API keys, and provisioning API keys for programmatic access.",
  },
  {
    q: "How are rate limits calculated?",
    a: "Free model usage is limited based on credit balance. Paid models follow documented rate limits.",
  },
  {
    q: "What API endpoints are available?",
    a: "OpenRouter supports OpenAI-compatible endpoints such as /completions and /chat/completions, along with a models API.",
  },
  {
    q: "What input formats are supported?",
    a: "The API supports text, images, and PDFs provided as URLs or base64-encoded data.",
  },
  {
    q: "How does streaming work?",
    a: "Streaming uses server-sent events (SSE). Enable it by setting stream to true in the request.",
  },
  {
    q: "What SDKs are supported?",
    a: "Any OpenAI-compatible SDK can be used with OpenRouter as a drop-in replacement.",
  },
  {
    q: "What data does OpenRouter log for API usage?",
    a: "OpenRouter logs metadata such as timestamps, models, and token counts, but not prompts or completions unless the user opts in.",
  },
  {
    q: "What data is logged for chatroom usage?",
    a: "Chatroom conversations are stored locally on the user’s device and are not synced to OpenRouter servers.",
  },
  {
    q: "Does OpenRouter share data with third parties?",
    a: "Requests are proxied to providers without prompt logging by OpenRouter. Providers may log data only if training options are enabled.",
  },
  {
    q: "What purchase options are available?",
    a: "Users purchase USD-denominated credits with manual or automatic top-ups.",
  },
  {
    q: "Do credits expire?",
    a: "Unused credits may expire after one year, according to OpenRouter’s terms.",
  },
  {
    q: "What should I do if my credits do not appear?",
    a: "Stripe payments may take up to an hour to process. If credits are still missing, contact support.",
  },
  {
    q: "What is the refund policy?",
    a: "Refunds for unused credits can be requested within 24 hours. Platform fees and crypto payments are non-refundable.",
  },
  {
    q: "How can I monitor credit usage?",
    a: "Usage can be tracked via the Activity page and the credits API.",
  },
  {
    q: "Is there a free tier?",
    a: "New users receive a small free allowance. Free models are available with lower rate limits.",
  },
  {
    q: "Are volume discounts available?",
    a: "No volume discounts are currently offered.",
  },
  {
    q: "What payment methods are accepted?",
    a: "Major credit cards, AliPay, and USDC crypto are supported. PayPal is planned.",
  },
  {
    q: "How does OpenRouter make money?",
    a: "OpenRouter earns revenue from credit purchase fees without marking up model pricing.",
  },
  {
    q: "How can I delete my account?",
    a: "Account deletion is available via Settings → Manage Account → Security. Unused credits are forfeited.",
  },
  {
    q: "How does team access work?",
    a: "Team and organization access is managed through OpenRouter’s organization features.",
  },
  {
    q: "What analytics are available?",
    a: "The Activity dashboard provides real-time usage and cost analytics.",
  },
  {
    q: "How can I report bugs or request changes?",
    a: "Bug reports and feature requests can be submitted through the OpenRouter Discord.",
  },
];


module.exports = faqs;
