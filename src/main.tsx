import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { App, type DemoLang } from './App';
import { hindiFailureMessages, hindiModuleMessages, hindiPickerMessages, hindiWebMessages } from './i18n/hindi';
import './styles.css';

// One client for the page. It looks for AI Wallet in the visitor's browser and,
// without the extension, offers the OpenRouter sign-in in the connect window.
const client = new AiConnect();

function Root() {
  // A shared link can open the demo in Hindi: ?lang=hi
  const [lang, setLang] = useState<DemoLang>(() =>
    new URLSearchParams(window.location.search).get('lang') === 'hi' ? 'hi' : 'en',
  );
  const hindi = lang === 'hi';
  // Declare the page language with the toggle, so screen readers (and, once
  // tensorpass/aiconnect#354 lands, dictation) follow the visitor's language.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <AiConnectProvider
      client={client}
      locale="en"
      messages={hindi ? hindiPickerMessages : undefined}
      moduleMessages={hindi ? hindiModuleMessages : undefined}
      webMessages={hindi ? hindiWebMessages : undefined}
      failureMessages={hindi ? hindiFailureMessages : undefined}
    >
      <App lang={lang} onToggleLang={() => setLang(hindi ? 'en' : 'hi')} />
    </AiConnectProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
