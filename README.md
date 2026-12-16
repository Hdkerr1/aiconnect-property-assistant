# BiharAssets AI Assistant — built with AI Connect

A property-marketplace AI assistant for Bihar, India, built with [AI Connect](https://github.com/tensorpass/aiconnect) by TensorPass. Visitors ask for a home, plot or shop in Hindi, Hinglish or English; the model searches the catalog through tools and answers **on the visitor's own AI account** (ChatGPT, Claude, Gemini, Grok or OpenRouter, held in AI Wallet). The site pays nothing per answer and holds no provider key.

**Live demo:** https://hdkerr1.github.io/aiconnect-property-assistant/

![BiharAssets AI Assistant demo](docs/screenshot-desktop.png)

![The same demo in Hindi — connect window copy supplied through the provider props](docs/screenshot-hindi.png)

## Why a marketplace wants this

Property search is a conversation, not a filter form. Buyers in Bihar ask things like "Patna me 60 lakh ke andar 3BHK" or "AIIMS ke paas plot" — in Hindi or Hinglish, often on low-end Android phones. A conventional AI chat would bill the marketplace for every one of those questions and rate-limit everyone on one API key. With AI Connect, each answer runs on the visitor's own AI plan, so the marketplace can offer AI search to every visitor at zero inference cost, and the visitor's credentials never touch the site.

## What the demo does

- **Catalog:** 19 sample listings across 7 Bihar cities (flats, houses, plots, shops; buy and rent), with filters. Sample data, clearly labelled — real listings live on [biharassets.com](https://biharassets.com).
- **Tools the model calls** (`src/tools/propertyTools.ts`):
  - `search_listings` — city, type, buy/rent, budget (₹), BHK, free-text locality words
  - `get_listing` — full details of one listing
  - `price_guidance` — price range and median for a city/type slice, so the assistant sets budget expectations before searching
- **Tool results render as listing cards** inside the chat, not raw JSON.
- **Hindi end to end:** the whole interface toggles between English and Hindi (Devanagari). The connect window, web-account sign-ins and failure lines use Hindi copy supplied through the provider's `messages`, `moduleMessages`, `webMessages` and `failureMessages` props (`src/i18n/hindi.ts`) — the pattern the AI Connect maintainers recommend for languages outside the five built in ones. The assistant itself replies in the visitor's language (English, Hindi or Hinglish) and formats prices in lakh/crore.
- **No server needed to try it:** tools are served from the page through a local `ToolSource`, so the demo is a static site. In production the same three tools move behind an MCP server with `McpToolSource`, with no change to the chat code.

## Run it locally

```bash
npm install
npm run dev
```

Open the printed localhost URL. To get answers, either install [AI Wallet](https://chromewebstore.google.com/detail/ai-wallet/gkmgamdkmlidbjfmheeghkcjdofdafge) and connect an AI account, or use **Sign in with OpenRouter** in the connect window — no extension needed.

```bash
npm run typecheck   # TypeScript, strict
npm run build       # static build in dist/
```

## How it is put together

| Piece | File |
| --- | --- |
| AiConnect client + provider (with Hindi copy) | `src/main.tsx` |
| Marketplace UI, chat panel, tool-result cards | `src/App.tsx` |
| Sample catalog + ₹ formatting | `src/data/listings.ts` |
| The three tools (`ToolSource`) | `src/tools/propertyTools.ts` |
| Hindi copy for the SDK surfaces | `src/i18n/hindi.ts` |

The chat is built on `useAiChat` with a custom interface, so tool results become listing cards. The system prompt holds the assistant to catalog truth: search before recommending, never invent listings or prices, say so when nothing matches, and suggest widening the budget or locality.

## What I learned building it

- **Time to first answer is short.** Provider + `useAiChat` + a `ToolSource` is an afternoon's work, and the OpenRouter sign-in means a visitor without the extension still gets answers — the demo works for anyone who opens it.
- **The tool loop is the product.** `price_guidance` changed the conversation quality more than any prompt tweak: the assistant now calibrates budget expectations before searching, the way a good broker does.
- **Hindi works today, with one gap.** Site-supplied messages localize every surface I used. The one thing a Hindi site cannot reach is dictation language: `dictationLanguage` follows the built in `locale`, so a Hindi visitor (`hi-IN` browser) is transcribed as `en-US` — the limit tracked in [tensorpass/aiconnect#354](https://github.com/tensorpass/aiconnect/issues/354), where I added the Hindi reproduction.
- **Bundle weight is worth watching.** The React build pulls in the PDF attachment worker (~1.2 MB) even for a chat that takes no attachments. A lazy chunk for attachments would help low-end phones — the exact devices this marketplace serves.

## Roadmap if this were production

1. Move the three tools behind an MCP server on the marketplace's own domain, with live listings, photos and enquiry submission as an approval-gated tool.
2. Seller-side tools: "price my plot" guidance from comparable listings, with the approval card before any enquiry is sent.
3. Hindi dictation once the `dictationLanguage` proposal lands, plus Hinglish suggestion chips tuned from real queries.

---

Built by **Abhishek Kumar** (Product Builder, AI & Digital Products) as a working demonstration for the TensorPass Product Manager application. AI Connect is open source under Apache 2.0; this demo is MIT.
