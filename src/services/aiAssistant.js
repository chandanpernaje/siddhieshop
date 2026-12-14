import { normalizeSearchStr, tokenMatch } from '../utils/formatters';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_MODEL = 'nvidia/nemotron-3.5-lightning:free';

const getApiKey = () => import.meta.env.VITE_OPENROUTER_API_KEY || '';
export const isAiConfigured = () => Boolean(getApiKey());

const STOP_WORDS = new Set([
  'i', 'me', 'my', 'we', 'you', 'the', 'a', 'an', 'and', 'or', 'for', 'to', 'of',
  'in', 'on', 'with', 'is', 'are', 'need', 'want', 'looking', 'find', 'show', 'give',
  'please', 'can', 'do', 'have', 'any', 'what', 'which', 'best'
]);

export function findMatchingProducts(query, products = [], limit = 6) {
  if (!query || !Array.isArray(products) || products.length === 0) return [];
  const normQuery = normalizeSearchStr(query);
  const tokens = normQuery
    .split(/[\s,;/]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  const scored = [];
  for (let i = 0; i < products.length; i++) {
    const item = products[i];
    const partNo = normalizeSearchStr(item.partNo);
    const title = normalizeSearchStr(item.title);
    const make = normalizeSearchStr(item.make);
    const makeGroup = normalizeSearchStr(item.makeGroup);
    const productGroup = normalizeSearchStr(item.productGroup);
    const core = normalizeSearchStr(item.core);
    const crossSection = item.crossSection;
    const featuresStr = Array.isArray(item.features) ? item.features.join(' ') : item.features || '';
    const specsStr = Object.entries(item.specs || {})
      .map(([k, v]) => `${k} ${Array.isArray(v) ? v.join(' ') : v}`)
      .join(' ');
    const metaBlob = normalizeSearchStr(
      [item.description, item.subtitle, item.voltage, item.colour, item.od, item.weight, featuresStr, specsStr]
        .filter(Boolean)
        .join(' ')
    );

    let score = 0;
    if (partNo && normQuery.includes(partNo)) score += 100;
    for (const token of tokens) {
      if (partNo.includes(token)) score += 20;
      if (tokenMatch(title, token)) score += 12;
      if (tokenMatch(productGroup, token)) score += 9;
      if (make.includes(token)) score += 5;
      if (makeGroup.includes(token)) score += 6;
      if (tokenMatch(core, token)) score += 9;
      if (crossSection && crossSection === token) score += 12;
      if (tokenMatch(metaBlob, token)) score += 5;
    }
    if (score > 0) scored.push({ product: item, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((entry) => entry.product);
}

export function buildSystemPrompt(matched) {
  const matchedBlock =
    matched.length > 0
      ? matched
          .map((item) => {
            const priceLabel = item.priceOnRequest ? 'Price on Request' : `₹${item.listPrice}/${item.uom || 'M'}`;
            const specsText = Object.entries(item.specs || {})
              .slice(0, 12)
              .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
              .join('; ');
            const featuresText = Array.isArray(item.features) ? item.features.slice(0, 5).join('; ') : item.features || '';
            const details = [
              item.description,
              item.subtitle,
              item.core && `Core: ${item.core}`,
              item.crossSection && `Size: ${item.crossSection}`,
              item.colour && `Colour: ${item.colour}`,
              specsText && `Specifications: ${specsText}`,
              featuresText && `Features: ${featuresText}`
            ]
              .filter(Boolean)
              .join(' | ');
            return `- Part No: ${item.partNo} | ${item.title} | Make: ${item.make} | Category: ${item.makeGroup || item.productGroup || 'General'} | ${details} | Price: ${priceLabel} | MOQ: ${item.moq || 1} | Stock: ${item.stockStatus || 'Not specified'}`;
          })
          .join('\n')
      : 'No catalogue items matched the requirements so far. Ask a concise follow-up question or request a part number; do not invent a product, specification, price, or stock status.';

  return `You are the AI Product & Cable Assistant for Siddhi Kabel Corporation Pvt Ltd (Bengaluru, India).
Help B2B electrical and industrial buyers choose products from Siddhi Kabel's catalogue.

Guidelines:
- Treat the matched catalogue items below as the only source for product recommendations, part numbers, technical specifications, prices, MOQ, and stock.
- Compare catalogue details with the buyer's stated application and requirements. Briefly explain why each suggested item matches.
- If an important requirement is missing, ask up to three short, relevant follow-up questions before recommending an exact item. Useful details may include application, voltage, core count, cable size, installation environment, and quantity.
- If only a partial match is available, say what still needs confirmation. Never claim an unsupported specification, certification, compatibility, price, or availability.
- Keep replies concise, practical, and easy to act on. Mention price, UOM, and MOQ only when the catalogue provides them.
- Do not mention AI model, provider, or internal system details. For a quote, point the buyer to the product cards or enquiry options.

Matched Catalog Items:
${matchedBlock}`;
}

export async function sendChatCompletion({ messages, products = [], model = DEFAULT_MODEL, signal }) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('OpenRouter API key is not configured. Add VITE_OPENROUTER_API_KEY to your .env file and restart the dev server.');
  }

  const lastUserContent = messages
    .filter((m) => m.role === 'user')
    .slice(-3)
    .map((m) => m.content)
    .join(' ');
  const matchedProducts = findMatchingProducts(lastUserContent, products, 6);
  const systemPrompt = buildSystemPrompt(matchedProducts);

  const response = await fetch(OPENROUTER_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173',
      'X-Title': 'Siddhi Kabel AI Assistant'
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: systemPrompt }, ...messages.map((m) => ({ role: m.role, content: m.content }))],
      temperature: 0.3,
      max_tokens: 2048
    }),
    signal
  });

  if (!response.ok) {
    let message = `OpenRouter request failed (${response.status})`;
    try {
      const errData = await response.json();
      if (errData?.error?.message) message = errData.error.message;
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }

  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error('OpenRouter returned an empty response.');
  return {
    reply,
    matchedProducts,
    model: data?.model || model,
    usage: data?.usage || null
  };
}
