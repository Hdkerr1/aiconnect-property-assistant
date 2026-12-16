import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useAiChat, useAiConnect, type ChatTurn, type ToolActivity } from '@tensorpass/aiconnect-react';
import { CITIES, LISTINGS, priceLabel, type Listing, type ListingType, type PropertyType } from './data/listings';
import { propertyTools } from './tools/propertyTools';

export type DemoLang = 'en' | 'hi';

const SYSTEM = `You are the property assistant of BiharAssets, a property marketplace for Bihar, India. You help visitors find homes, plots and shops to buy or rent.

Rules:
- Always call search_listings before recommending any property. Never invent listings, prices or localities; only use tool results.
- Use price_guidance when the visitor is unsure about budget for a city.
- If search_listings returns nothing, say so honestly, suggest widening the budget or trying a nearby locality, and search again with wider criteria when the visitor agrees.
- Reply in the visitor's language: English, Hindi (Devanagari) or Hinglish (Roman Hindi), matching how they wrote.
- Write prices in Indian format: ₹45 lakh, ₹1.2 crore, ₹9,000/month for rent.
- Keep answers short and useful: name the best 2-3 matches, one line each on why it fits, then ask one follow-up question (budget, locality or move-in time) when it helps.
- These are demo listings in a sample catalog. If asked whether a listing is really available, say this is a demo catalog and real listings live on biharassets.com.
- Never ask for personal details such as phone numbers or addresses.`;

const SUGGESTIONS = [
  'Patna me ₹60 lakh ke andar 3BHK flat dikhao',
  'Plots near AIIMS Patna under ₹30 lakh',
  '2BHK for rent in Gaya under ₹10,000/month',
  'Muzaffarpur me ghar kharidne ke liye best area kaun sa hai?',
];

const TYPE_LABEL: Record<PropertyType, string> = {
  flat: 'Flat',
  house: 'House',
  plot: 'Plot',
  shop: 'Shop',
};

const STRINGS = {
  en: {
    brandSub: 'AI Assistant demo',
    builtWith: 'Built with AI Connect by TensorPass',
    heroTitle: 'Find your home in Bihar — ask in Hindi or English',
    heroBody:
      'The assistant searches this catalog with tools and answers on your AI account. The marketplace pays nothing per answer, holds no API key, and your credentials never leave your wallet.',
    heroNote: (count: number, cities: number) => `Demo catalog: ${count} sample listings across ${cities} cities.`,
    city: 'City',
    all: 'All',
    wantTo: 'I want to',
    buyOrRent: 'Buy or rent',
    buy: 'Buy',
    rent: 'Rent',
    type: 'Type',
    allTypes: 'All types',
    ofListings: (shown: number, total: number) => `${shown} of ${total} listings`,
    empty: 'No demo listing matches these filters. Try widening them.',
    forRent: 'For rent',
    forSale: 'For sale',
    chatTitle: 'AI Property Assistant',
    answeringOn: (provider: string) => `Answering on your ${provider} account`,
    runsOnOwn: 'Runs on your own AI account',
    welcome:
      'Ask for a home, plot or shop in Hindi or English. Your own ChatGPT, Claude or Gemini answers through AI Wallet — this site pays nothing per answer and holds no API key.',
    connect: 'Connect your AI',
    noExtension: 'No extension? The connect window also offers Sign in with OpenRouter.',
    thinking: 'Thinking…',
    askPlaceholder: 'Ask in Hindi or English…',
    ask: 'Ask',
    stop: 'Stop',
    searching: 'Searching listings…',
    searched: 'Searched the catalog',
    checkingPrices: 'Checking price ranges…',
    checkedPrices: 'Checked price ranges',
    readingDetails: 'Reading listing details…',
    readDetails: 'Read listing details',
    askAi: 'Ask AI',
    closeAssistant: 'Close assistant',
    howTitle: 'How this demo works',
    how1Title: '1. Your AI answers',
    how1Body:
      "AI Connect connects the page to AI Wallet, the visitor's extension (or an OpenRouter sign-in). Each answer runs on the visitor's own ChatGPT, Claude, Gemini or OpenRouter account.",
    how2Title: '2. Tools search the catalog',
    how2Body:
      'The model calls search_listings, get_listing and price_guidance before recommending, so answers come from real catalog data — and the results render as cards in the chat.',
    how3Title: '3. The site pays nothing per answer',
    how3Body:
      'No provider key on the site, no per-token bill, no rate limit shared across visitors. A marketplace can offer AI search to every visitor, including on low-end phones, at zero inference cost.',
    footerBuiltBy: 'Demo built by',
    footerWith: 'with',
    footerBy: 'by TensorPass. Sample listings are illustrative; real listings live on',
    langToggle: 'हिंदी',
  },
  hi: {
    brandSub: 'AI सहायक डेमो',
    builtWith: 'TensorPass के AI Connect से बनाया गया',
    heroTitle: 'बिहार में अपना घर खोजें — हिंदी या English में पूछें',
    heroBody:
      'सहायक टूल्स से इस कैटलॉग को खोजता है और आपके AI खाते से जवाब देता है। मार्केटप्लेस प्रति जवाब कुछ नहीं देता, कोई API कुंजी नहीं रखता, और आपकी जानकारी आपके वॉलेट से बाहर नहीं जाती।',
    heroNote: (count: number, cities: number) => `डेमो कैटलॉग: ${cities} शहरों में ${count} नमूना लिस्टिंग।`,
    city: 'शहर',
    all: 'सभी',
    wantTo: 'मैं चाहता हूँ',
    buyOrRent: 'खरीदना या किराए पर',
    buy: 'खरीदना',
    rent: 'किराए पर',
    type: 'प्रकार',
    allTypes: 'सभी प्रकार',
    ofListings: (shown: number, total: number) => `${total} में से ${shown} लिस्टिंग`,
    empty: 'इन फ़िल्टर से कोई डेमो लिस्टिंग नहीं मिलती। इन्हें व्यापक करके देखें।',
    forRent: 'किराए के लिए',
    forSale: 'बिक्री के लिए',
    chatTitle: 'AI प्रॉपर्टी सहायक',
    answeringOn: (provider: string) => `आपके ${provider} खाते से जवाब दे रहा है`,
    runsOnOwn: 'आपके अपने AI खाते पर चलता है',
    welcome:
      'हिंदी या English में घर, प्लॉट या दुकान के बारे में पूछें। आपका अपना ChatGPT, Claude या Gemini AI Wallet के ज़रिए जवाब देता है — यह साइट प्रति जवाब कुछ नहीं देती और कोई API कुंजी नहीं रखती।',
    connect: 'अपना AI जोड़ें',
    noExtension: 'एक्सटेंशन नहीं है? कनेक्ट विंडो OpenRouter से साइन इन का विकल्प भी देती है।',
    thinking: 'सोच रहा है…',
    askPlaceholder: 'हिंदी या English में पूछें…',
    ask: 'पूछें',
    stop: 'रोकें',
    searching: 'लिस्टिंग खोजी जा रही हैं…',
    searched: 'कैटलॉग खोजा गया',
    checkingPrices: 'कीमत की सीमा जाँची जा रही है…',
    checkedPrices: 'कीमत की सीमा जाँची गई',
    readingDetails: 'लिस्टिंग का विवरण पढ़ा जा रहा है…',
    readDetails: 'लिस्टिंग का विवरण पढ़ा गया',
    askAi: 'AI से पूछें',
    closeAssistant: 'सहायक बंद करें',
    howTitle: 'यह डेमो कैसे काम करता है',
    how1Title: '1. आपका AI जवाब देता है',
    how1Body:
      'AI Connect पेज को AI Wallet से जोड़ता है — विज़िटर का एक्सटेंशन (या OpenRouter साइन इन)। हर जवाब विज़िटर के अपने ChatGPT, Claude, Gemini या OpenRouter खाते पर चलता है।',
    how2Title: '2. टूल्स कैटलॉग खोजते हैं',
    how2Body:
      'मॉडल सुझाव देने से पहले search_listings, get_listing और price_guidance कॉल करता है, इसलिए जवाब असली कैटलॉग डेटा से आते हैं — और परिणाम चैट में कार्ड के रूप में दिखते हैं।',
    how3Title: '3. साइट प्रति जवाब कुछ नहीं देती',
    how3Body:
      'साइट पर कोई प्रोवाइडर कुंजी नहीं, प्रति टोकन बिल नहीं, सभी विज़िटरों के बीच साझा रेट लिमिट नहीं। एक मार्केटप्लेस हर विज़िटर को — कम क्षमता वाले फ़ोन पर भी — शून्य अनुमान लागत पर AI खोज दे सकता है।',
    footerBuiltBy: 'डेमो बनाया',
    footerWith: 'द्वारा',
    footerBy: 'TensorPass के साथ। नमूना लिस्टिंग केवल उदाहरण हैं; असली लिस्टिंग यहाँ हैं:',
    langToggle: 'English',
  },
};

type Strings = (typeof STRINGS)['en'];

function TypeIcon({ type }: { type: PropertyType }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  if (type === 'flat') {
    return (
      <svg {...common}>
        <rect x="5" y="3" width="14" height="18" rx="1" />
        <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3" />
      </svg>
    );
  }
  if (type === 'house') {
    return (
      <svg {...common}>
        <path d="M3 11 12 4l9 7" />
        <path d="M5 10v10h14V10" />
        <path d="M10 20v-5h4v5" />
      </svg>
    );
  }
  if (type === 'plot') {
    return (
      <svg {...common}>
        <path d="M4 20 20 20M6 20V9l6-4 6 4v11" />
        <path d="M6 13h12" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M4 7l1.5-3h13L20 7M4 7h16M4 7v3a3 3 0 0 0 6 0 3 3 0 0 0 4 0 3 3 0 0 0 6 0V7M5 13v8h14v-8" />
    </svg>
  );
}

function ListingCard({ listing, strings }: { listing: Listing; strings: Strings }) {
  return (
    <article className="card">
      <div className={`card-media media-${listing.propertyType}`}>
        <TypeIcon type={listing.propertyType} />
        <span className="card-badge">{listing.listingType === 'rent' ? strings.forRent : strings.forSale}</span>
      </div>
      <div className="card-body">
        <p className="card-price">{priceLabel(listing)}</p>
        <h3>{listing.title}</h3>
        <p className="card-meta">
          {listing.locality}, {listing.city} · {listing.areaSqft.toLocaleString('en-IN')} sq ft
          {listing.bhk ? ` · ${listing.bhk} BHK` : ''}
        </p>
        <ul className="card-tags">
          {listing.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Minimal, safe rendering of the model's Markdown: bold spans and bullet lines. */
function AnswerText({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let bullets: string[] = [];

  const renderInline = (line: string, key: string) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
      part.startsWith('**') && part.endsWith('**') ? (
        <strong key={`${key}-${index}`}>{part.slice(2, -2)}</strong>
      ) : (
        <span key={`${key}-${index}`}>{part}</span>
      ),
    );

  const flushBullets = () => {
    if (!bullets.length) return;
    const items = bullets;
    bullets = [];
    blocks.push(
      <ul key={`ul-${blocks.length}`} className="answer-list">
        {items.map((item, index) => (
          <li key={index}>{renderInline(item, `li-${index}`)}</li>
        ))}
      </ul>,
    );
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushBullets();
      return;
    }
    if (/^[-•*]\s+/.test(line)) {
      bullets.push(line.replace(/^[-•*]\s+/, ''));
      return;
    }
    flushBullets();
    blocks.push(<p key={`p-${index}`}>{renderInline(line, `p-${index}`)}</p>);
  });
  flushBullets();
  return <div className="answer">{blocks}</div>;
}

interface ToolListing {
  id: string;
  title: string;
  locality: string;
  city: string;
  price: string;
  areaSqft: number;
  bhk: number | null;
  description?: string;
}

function parseToolListings(activity: ToolActivity): ToolListing[] | null {
  if (!activity.result) return null;
  try {
    const parsed = JSON.parse(activity.result) as { listings?: ToolListing[] } & Partial<ToolListing>;
    if (Array.isArray(parsed.listings)) return parsed.listings;
    if (parsed.id && parsed.title) return [parsed as ToolListing];
    return null;
  } catch {
    return null;
  }
}

function ToolActivityView({ activity, strings }: { activity: ToolActivity; strings: Strings }) {
  const listings = parseToolListings(activity);
  const running = activity.result === null;
  const label =
    activity.call.name === 'search_listings'
      ? running
        ? strings.searching
        : strings.searched
      : activity.call.name === 'price_guidance'
        ? running
          ? strings.checkingPrices
          : strings.checkedPrices
        : running
          ? strings.readingDetails
          : strings.readDetails;

  return (
    <div className="tool-activity">
      <p className="tool-label">{label}</p>
      {listings?.map((listing) => (
        <div key={listing.id} className="tool-card">
          <div>
            <p className="tool-card-title">{listing.title}</p>
            <p className="tool-card-meta">
              {listing.locality}, {listing.city} · {listing.areaSqft.toLocaleString('en-IN')} sq ft
              {listing.bhk ? ` · ${listing.bhk} BHK` : ''}
            </p>
            {listing.description ? <p className="tool-card-desc">{listing.description}</p> : null}
          </div>
          <p className="tool-card-price">{listing.price}</p>
        </div>
      ))}
    </div>
  );
}

function TurnView({ turn, strings }: { turn: ChatTurn; strings: Strings }) {
  return (
    <div className="turn">
      <p className="question">{turn.question}</p>
      {turn.tools
        .filter((activity) => activity.visible !== false)
        .map((activity) => (
          <ToolActivityView key={activity.call.id} activity={activity} strings={strings} />
        ))}
      {turn.answer ? <AnswerText text={turn.answer} /> : null}
    </div>
  );
}

function ChatPanel({ strings, onClose }: { strings: Strings; onClose: () => void }) {
  const { turns, send, stop, busy, error, connected } = useAiChat({ system: SYSTEM, tools: propertyTools });
  const { state, openPicker } = useAiConnect();
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [turns, busy]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || busy) return;
    if (!connected) {
      openPicker();
      return;
    }
    void send(trimmed);
    setDraft('');
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(draft);
  };

  const providerName = state.status === 'connected' ? state.providerName : null;

  return (
    <section className="chat" aria-label={strings.chatTitle}>
      <header className="chat-head">
        <div>
          <h2>{strings.chatTitle}</h2>
          <p>{connected ? strings.answeringOn(providerName ?? 'AI') : strings.runsOnOwn}</p>
        </div>
        <span className="chat-powered">AI Connect</span>
        <button type="button" className="chat-close" onClick={onClose} aria-label={strings.closeAssistant}>
          ×
        </button>
      </header>

      <div className="chat-scroll" ref={scrollRef}>
        {!connected ? (
          <div className="chat-welcome">
            <p>{strings.welcome}</p>
            <button type="button" className="connect-btn" onClick={openPicker}>
              {strings.connect}
            </button>
            <p className="chat-note">{strings.noExtension}</p>
          </div>
        ) : null}

        {turns.map((turn, index) => (
          <TurnView key={index} turn={turn} strings={strings} />
        ))}

        {busy ? <p className="thinking">{strings.thinking}</p> : null}
        {error ? (
          <p className="chat-error" role="alert">
            {error}
          </p>
        ) : null}

        <div className="chips">
          {SUGGESTIONS.map((suggestion) => (
            <button key={suggestion} type="button" className="chip" onClick={() => ask(suggestion)} disabled={busy}>
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <form className="chat-form" onSubmit={submit}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={strings.askPlaceholder}
          aria-label={strings.askPlaceholder}
        />
        {busy ? (
          <button type="button" className="send-btn stop" onClick={stop}>
            {strings.stop}
          </button>
        ) : (
          <button type="submit" className="send-btn">
            {strings.ask}
          </button>
        )}
      </form>
    </section>
  );
}

export function App({ lang, onToggleLang }: { lang: DemoLang; onToggleLang: () => void }) {
  const strings = STRINGS[lang];
  const [city, setCity] = useState('All');
  const [listingType, setListingType] = useState<'all' | ListingType>('all');
  const [propertyType, setPropertyType] = useState<'all' | PropertyType>('all');
  const [chatOpen, setChatOpen] = useState(false);

  const visible = useMemo(
    () =>
      LISTINGS.filter((listing) => {
        if (city !== 'All' && listing.city !== city) return false;
        if (listingType !== 'all' && listing.listingType !== listingType) return false;
        if (propertyType !== 'all' && listing.propertyType !== propertyType) return false;
        return true;
      }),
    [city, listingType, propertyType],
  );

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">B</span>
          <div>
            <p className="brand-name">BiharAssets</p>
            <p className="brand-sub">{strings.brandSub}</p>
          </div>
        </div>
        <div className="topbar-actions">
          <button type="button" className="lang-toggle" onClick={onToggleLang}>
            {strings.langToggle}
          </button>
          <a className="topbar-link" href="https://github.com/tensorpass/aiconnect" target="_blank" rel="noreferrer">
            {strings.builtWith}
          </a>
        </div>
      </header>

      <section className="hero">
        <h1>{strings.heroTitle}</h1>
        <p>{strings.heroBody}</p>
        <p className="hero-note">{strings.heroNote(LISTINGS.length, CITIES.length)}</p>
      </section>

      <main className="layout">
        <section className="catalog" aria-label="Listings">
          <div className="filters">
            <label>
              {strings.city}
              <select value={city} onChange={(event) => setCity(event.target.value)}>
                <option value="All">{strings.all}</option>
                {CITIES.map((entry) => (
                  <option key={entry}>{entry}</option>
                ))}
              </select>
            </label>
            <label>
              {strings.wantTo}
              <select
                value={listingType}
                onChange={(event) => setListingType(event.target.value as 'all' | ListingType)}
              >
                <option value="all">{strings.buyOrRent}</option>
                <option value="buy">{strings.buy}</option>
                <option value="rent">{strings.rent}</option>
              </select>
            </label>
            <label>
              {strings.type}
              <select
                value={propertyType}
                onChange={(event) => setPropertyType(event.target.value as 'all' | PropertyType)}
              >
                <option value="all">{strings.allTypes}</option>
                {(Object.keys(TYPE_LABEL) as PropertyType[]).map((type) => (
                  <option key={type} value={type}>
                    {TYPE_LABEL[type]}
                  </option>
                ))}
              </select>
            </label>
            <p className="filter-count">{strings.ofListings(visible.length, LISTINGS.length)}</p>
          </div>

          <div className="grid">
            {visible.map((listing) => (
              <ListingCard key={listing.id} listing={listing} strings={strings} />
            ))}
          </div>
          {visible.length === 0 ? <p className="empty">{strings.empty}</p> : null}
        </section>

        <div className={`chat-wrap ${chatOpen ? 'open' : ''}`}>
          <ChatPanel strings={strings} onClose={() => setChatOpen(false)} />
        </div>
      </main>

      <button type="button" className="chat-fab" onClick={() => setChatOpen((open) => !open)}>
        {chatOpen ? strings.closeAssistant : strings.askAi}
      </button>

      <section className="how">
        <h2>{strings.howTitle}</h2>
        <div className="how-grid">
          <article>
            <h3>{strings.how1Title}</h3>
            <p>{strings.how1Body}</p>
          </article>
          <article>
            <h3>{strings.how2Title}</h3>
            <p>{strings.how2Body}</p>
          </article>
          <article>
            <h3>{strings.how3Title}</h3>
            <p>{strings.how3Body}</p>
          </article>
        </div>
      </section>

      <footer className="footer">
        <p>
          {strings.footerBuiltBy} <strong>Abhishek Kumar</strong> {strings.footerWith}{' '}
          <a href="https://tensorpass.app/docs" target="_blank" rel="noreferrer">
            AI Connect
          </a>{' '}
          {strings.footerBy}{' '}
          <a href="https://biharassets.com" target="_blank" rel="noreferrer">
            biharassets.com
          </a>
          .
        </p>
      </footer>
    </div>
  );
}
