// Hindi (Devanagari) copy for AI Connect, supplied by the site through the provider's
// `messages`, `moduleMessages`, `webMessages` and `failureMessages` props — the pattern
// the AI Connect maintainers recommend for languages outside the five built in ones
// (en, fr, he, ar, zh). Brand names stay in Latin script, as in the built in copy.

import type {
  FailureMessages,
  ModuleMessages,
  PickerMessages,
  WebAccountMessages,
} from '@tensorpass/aiconnect-react';

export const hindiPickerMessages: PickerMessages = {
  dir: 'ltr',
  title: 'अपना AI जोड़ें',
  close: 'बंद करें',
  back: 'पीछे',
  help: 'यह कैसे काम करता है',
  aboutTitle: 'आपका AI, इसी साइट पर',
  aboutPoints: [
    'आपके AI खाते AI Wallet एक्सटेंशन में रहते हैं, आपके अपने कंप्यूटर पर।',
    'यह साइट वॉलेट से जवाब मांगती है; आपकी कुंजियाँ या आपकी दूसरी बातचीत इसे कभी नहीं दिखतीं।',
    'हर साइट के लिए खाता आप चुनते हैं, और किसी भी समय वॉलेट से साइट बंद कर सकते हैं।',
  ],
  checking: '{wallet} खोजा जा रहा है',
  connectTitle: 'यहाँ अपना AI इस्तेमाल करें',
  connectText: '{wallet} इस साइट को उसी AI प्लान से जवाब देता है जिसके लिए आप पहले से भुगतान करते हैं।',
  connectButton: '{wallet} जोड़ें',
  waitingTitle: '{wallet} में आगे बढ़ें',
  waitingText: 'इसकी विंडो खुली है। यह पेज अपने आप आगे बढ़ेगा।',
  installTitle: 'यहाँ अपना ChatGPT, Claude या Gemini प्लान इस्तेमाल करें',
  installText: (browser) =>
    `AI Wallet को ${browser ?? 'अपने ब्राउज़र'} में जोड़ें और यह साइट उसी AI प्लान से जवाब देगी ` +
    'जिसके लिए आप पहले से भुगतान करते हैं: ChatGPT, Claude, Gemini, Grok और अन्य।',
  addToBrowser: (browser) => `${browser} में जोड़ें`,
  installButton: 'AI Wallet इंस्टॉल करें',
  safariAlreadyAdded:
    'पहले से जोड़ा है? Safari के टूलबार में AI Wallet पर क्लिक करें और हर वेबसाइट पर हमेशा अनुमति दें चुनें।',
  phone: {
    appTitle: 'इस डिवाइस पर अपना AI इस्तेमाल करें',
    appText:
      'TensorPass ऐप आपके AI खाते इस डिवाइस पर रखता है और आपके द्वारा स्वीकृत साइटों को जवाब देता है। ' +
      'इसे इंस्टॉल करें, फिर यहाँ अपना AI इस्तेमाल करने के लिए Safari में AI Wallet को अनुमति दें।',
    appButton: 'TensorPass ऐप पाएँ',
    switchTitle: 'Safari या AI Wallet में आगे बढ़ें',
    switchText: 'AI Wallet Safari और अपने ऐप में साइटों को जवाब देता है। इस पेज को किसी एक में खोलें।',
    appOnlyTitle: 'AI Wallet में आगे बढ़ें',
    appOnlyText: 'AI Wallet अपने ऐप में साइटों को जवाब देता है। इस पेज को वहीं खोलें।',
    safariButton: 'Safari में खोलें',
    appBrowserButton: 'AI Wallet में खोलें',
  },
  android: {
    title: 'इस फ़ोन पर अपना AI इस्तेमाल करें',
    text: 'यह साइट इस फ़ोन के TensorPass ऐप के ज़रिए, आपके AI खातों से जवाब देती है।',
    button: 'TensorPass इस्तेमाल करें',
    blockedTitle: 'इस साइट को TensorPass ऐप तक पहुँचने दें',
    blockedText:
      'यह ब्राउज़र इस साइट को इस फ़ोन के ऐप्स से रोकता है। Chrome में More, फिर Site controls, फिर ' +
      'Permissions पर टैप करें और Apps on device को अनुमति दें। साइट को अनुमति मिलते ही Use TensorPass यहाँ वापस आएगा।',
    allowLine: 'जब ब्राउज़र इस साइट को इस डिवाइस के अन्य ऐप्स और सेवाओं तक पहुँचने देने को कहे, तो Allow पर टैप करें।',
  },
  refusals: {
    declined: {
      title: 'आपने इस साइट को अस्वीकार किया',
      text: 'यहाँ अपना AI इस्तेमाल करने के लिए फिर से जोड़ें और {wallet} में साइट को स्वीकृति दें।',
      action: 'फिर से जोड़ें',
    },
    closed: {
      title: '{wallet} की विंडो बंद हो गई',
      text: 'इस साइट को जोड़ना पूरा करने के लिए इसे फिर से खोलें।',
      action: '{wallet} खोलें',
    },
    interrupted: {
      title: '{wallet} अंत से पहले रुक गया',
      text: 'इस साइट को जोड़ना पूरा करने के लिए इसे फिर से खोलें।',
      action: '{wallet} खोलें',
    },
    failed: { title: '{wallet} जुड़ नहीं सका', text: '', action: 'फिर से कोशिश करें' },
  },
};

export const hindiModuleMessages: ModuleMessages = {
  dir: 'ltr',
  title: 'AI से पूछें',
  pageTitle: 'AI मोड',
  openChat: 'चैट खोलें',
  closeChat: 'चैट बंद करें',
  approvalTitle: 'इस कार्रवाई को स्वीकृति दें?',
  approve: 'स्वीकृति दें',
  decline: 'अस्वीकार करें',
  approveKind: 'इस चैट में हमेशा स्वीकृति दें',
  approvalAction: 'यह कार्रवाई',
  approvalWaiting: 'आपकी प्रतीक्षा में',
  approvalApproved: 'स्वीकृत',
  approvalDeclined: 'अस्वीकृत',
  approvalExpired: 'समय पर जवाब नहीं मिला',
  approvalUnanswered: 'जवाब नहीं मिला',
  approvalBlocked: 'कार्रवाई रोकी गई',
  allowAnyway: 'फिर भी अनुमति दें',
  approvalFellBack: 'बहुत सारी कार्रवाइयाँ रोकी गईं। अब यह चैट हर कार्रवाई से पहले आपसे पूछेगी।',
  approvalReadOnlyClaim: 'यह टूल कहता है कि यह केवल पढ़ता है, लेकिन यह कॉल डेटा बदलेगी।',
  verifyTitle: 'अपने दूसरे कारक से इस कार्रवाई की पुष्टि करें',
  verifyPasskey: 'पासकी से पुष्टि करें',
  verifyCodeLabel: 'कोड',
  verifyCode: 'पुष्टि करें',
  verifyChecking: 'जाँच हो रही है',
  cosignWaiting: '{name} की स्वीकृति की प्रतीक्षा में',
  cosignApproved: '{name} द्वारा स्वीकृत',
  cosignRefused: '{name} द्वारा अस्वीकृत',
  cosignWithdraw: 'अनुरोध वापस लें',
  cosignWithdrawn: 'अनुरोध वापस लिया गया',
  intro: 'आप क्या जानना चाहेंगे?',
  placeholder: 'एक सवाल पूछें',
  searchPlaceholder: 'खोजें या सवाल पूछें',
  searchLabel: 'इस साइट से पूछें',
  suggestionsLabel: 'सुझाए गए सवाल',
  send: 'भेजें',
  stop: 'रोकें',
  stopped: 'जवाब रोका गया',
  newChat: 'नई चैट',
  close: 'बंद करें',
  clear: 'साफ़ करें',
  question: 'आपका सवाल',
  answersWith: 'जवाब देता है',
  thinking: 'सोच रहा है',
  toolRunning: 'चल रहा है',
  toolDone: 'हो गया',
  toolFailed: 'असफल',
  toolStopped: 'रुका',
  connect: 'अपना AI जोड़ें',
  pendingText: 'आपका सवाल तैयार है। जवाब देखने के लिए अपना AI जोड़ें।',
  retry: 'फिर से कोशिश करें',
  guardQuestion: 'यह चैट साइट के बारे में सवालों के जवाब देती है। जो आप यहाँ खोज रहे हैं, उसके बारे में पूछें।',
  guardAnswer: 'यह जवाब रोक दिया गया क्योंकि इसने साइट के नियम तोड़े। किसी और तरीके से पूछकर देखें।',
  attach: 'फ़ाइलें जोड़ें',
  attachDrop: 'जोड़ने के लिए छोड़ें',
  attachRefusedType: 'इस प्रकार की फ़ाइल नहीं जोड़ी जा सकती। दूसरी फ़ाइल चुनें।',
  attachRefusedSize: 'जोड़ने के लिए बहुत बड़ी है। एक सवाल की फ़ाइलें {size} से कम रहती हैं।',
  attachRefusedCount: 'जोड़ने के लिए बहुत सारी फ़ाइलें हैं। प्रति सवाल सीमा: {count}।',
  attachUnreadable: 'आपका ब्राउज़र {name} नहीं पढ़ सका। इसे फिर से जोड़ें, या दूसरी फ़ाइल चुनें।',
  attachmentRemove: '{name} हटाएँ',
  attachmentReading: 'पढ़ा जा रहा है',
  imageUnread: '{account} द्वारा नहीं पढ़ी गई',
  unreadPages: 'वे छवियाँ या पेज जो {account} को नहीं भेजे गए, क्योंकि वह उन्हें नहीं पढ़ता: {count}।',
  dictate: 'बोलकर लिखें',
  dictating: 'सुन रहा है',
  transcribing: 'आपके शब्द लिखे जा रहे हैं',
  dictationCancel: 'रद्द करें',
  dictationStop: 'हो गया',
  micDenied: 'अपने ब्राउज़र के एड्रेस बार में इस साइट के लिए माइक्रोफ़ोन की अनुमति दें, फिर कोशिश करें।',
  dictationFailed: 'बोलकर लिखना नहीं हो सका। अपना सवाल टाइप करें या फिर से कोशिश करें।',
  dictationLimit: 'इस साइट ने आज के बोलकर लिखने के मिनट इस्तेमाल कर लिए हैं। अपना सवाल टाइप करें।',
  openImage: 'छवि खोलें',
  imageOf: 'छवि {index} / {count}',
  previousImage: 'पिछली छवि',
  nextImage: 'अगली छवि',
  copyCode: 'कोड कॉपी करें',
  codeCopied: 'कॉपी हो गया',
  credit: 'AI सुविधाएँ TensorPass द्वारा संचालित',
};

export const hindiWebMessages: WebAccountMessages = {
  offerTitle: 'या यहाँ कोई खाता इस्तेमाल करें',
  signInWith: '{account} से साइन इन करें',
  signingInTitle: '{account} विंडो में आगे बढ़ें',
  signingInText: 'वहाँ साइन इन करें। यह पेज अपने आप आगे बढ़ेगा।',
  cancel: 'रद्द करें',
  answers: { tensorpass: 'आपका TensorPass प्लान जवाब देता है', openrouter: 'आपका OpenRouter खाता जवाब देता है' },
  storedText:
    'यह साइट आपका साइन इन इस ब्राउज़र में रखती है, और साइट की स्क्रिप्ट इसे पढ़ सकती हैं। AI Wallet ' +
    'एक्सटेंशन अपने खातों को साइट की पहुँच से बाहर रखता है।',
  signOut: 'साइन आउट करें',
  failures: {
    declined: 'आपने {account} में साइन इन रद्द कर दिया।',
    failed: '{account} साइन इन पूरा नहीं कर सका। फिर से कोशिश करें।',
    expired: '{account} में साइन इन में बहुत समय लगा। फिर से कोशिश करें।',
  },
  activeKey: {
    text: 'आपने इस साइट से साइन आउट किया। आपकी {account} कुंजी तब तक काम करती है जब तक आप उसे हटाते नहीं।',
    link: '{account} पर कुंजी हटाएँ',
  },
  plan: {
    title: 'आपके TensorPass खाते में अभी कोई प्लान नहीं है',
    text: 'यहाँ जवाब पाने के लिए एक प्लान चुनें। आपका सवाल रखा गया है और प्लान सक्रिय होते ही उसका जवाब मिलेगा।',
    choose: '{plan} चुनें',
    perMonth: '{price} प्रति माह',
    waiting: 'TensorPass टैब में पूरा करें। प्लान सक्रिय होते ही यह चैट जवाब देगी।',
    failed: 'TensorPass ने अपने प्लान नहीं भेजे। फिर से कोशिश करें।',
  },
};

export const hindiFailureMessages: FailureMessages = {
  codes: {
    plan_inactive: 'आपका TensorPass प्लान सक्रिय नहीं है। इसे इस्तेमाल करते रहने के लिए {wallet} में एक प्लान चुनें।',
    plan_budget_spent:
      'आपके TensorPass प्लान ने इस महीने का बजट इस्तेमाल कर लिया है। {wallet} में बड़े प्लान पर जाएँ, ' +
      'या अगले महीने तक प्रतीक्षा करें।',
    plan_level_not_included:
      'आपके TensorPass प्लान में बुद्धिमत्ता का यह स्तर शामिल नहीं है। {wallet} में दूसरा स्तर चुनें, ' +
      'या बड़े प्लान पर जाएँ।',
    account_signed_out: '{account} ने आपको साइन आउट कर दिया। {wallet} में {account} में फिर से साइन इन करें, फिर कोशिश करें।',
    account_key_invalid: 'आपकी {account} API कुंजी अस्वीकार कर दी गई। {wallet} में इसे बदलें, फिर कोशिश करें।',
    account_no_credit:
      'आपके {account} खाते में क्रेडिट नहीं बचा है। {account} से क्रेडिट जोड़ें, या {wallet} में दूसरा ' +
      'खाता चुनें।',
    account_limit: '{account} अभी अपनी उपयोग सीमा तक पहुँच गया है। बाद में कोशिश करें, या {wallet} में दूसरा खाता चुनें।',
    conversation_too_long: 'यह बातचीत {account} की पढ़ने की क्षमता से लंबी है। नई बातचीत शुरू करें, या कम फ़ाइलें भेजें।',
    provider_down: '{account} अभी जवाब नहीं दे रहा है। थोड़ी देर में फिर से कोशिश करें।',
    provider_unreachable: '{account} तक पहुँचा नहीं जा सका। अपना इंटरनेट कनेक्शन जाँचें, फिर कोशिश करें।',
    model_unavailable: '{account} यह मॉडल नहीं देता। {wallet} में इस साइट के लिए दूसरा मॉडल चुनें।',
    provider_refused: '{account} इस सवाल का जवाब नहीं दे सका। फिर से कोशिश करें, या {wallet} में दूसरा खाता चुनें।',
    answer_interrupted: 'जवाब अंत से पहले रुक गया। पूरा जवाब पाने के लिए फिर से पूछें।',
    site_busy: 'यह साइट एक साथ बहुत सारे सवाल पूछ रही है। थोड़ी देर प्रतीक्षा करें, फिर कोशिश करें।',
    site_daily_limit:
      'इस साइट ने आज का AI उपयोग कर लिया है। {wallet} की सेटिंग्स में इसकी दैनिक सीमा बढ़ाएँ, या ' +
      'कल फिर कोशिश करें।',
    site_dictation_limit:
      'इस साइट ने आज के बोलकर लिखने के मिनट इस्तेमाल कर लिए हैं। अपना सवाल टाइप करें, या {wallet} की ' +
      'सेटिंग्स में सीमा बढ़ाएँ।',
    wallet_locked: '{wallet} लॉक है। इसे अनलॉक करें, फिर कोशिश करें।',
    wallet_not_set_up: '{wallet} अभी सेट अप नहीं है। {wallet} खोलकर इसे सेट अप करें, फिर कोशिश करें।',
    no_account: '{wallet} में अभी कोई AI खाता नहीं है। {wallet} में एक खाता जोड़ें, फिर कोशिश करें।',
    account_removed: 'जो खाता जवाब दे रहा था, वह {wallet} से हटा दिया गया। दूसरे खाते से जवाब पाने के लिए फिर से पूछें।',
    site_not_connected: 'यह साइट अभी आपके AI से जुड़ी नहीं है। इसे जोड़ें, फिर कोशिश करें।',
    approval_needed: '{wallet} को इस साइट के लिए आपकी स्वीकृति चाहिए। स्वीकृति देने के लिए अपना AI जोड़ें पर क्लिक करें।',
    site_declined: 'आपने {wallet} में इस साइट को अस्वीकार किया। स्वीकृति देने के लिए फिर से जोड़ें।',
    wallet_window_closed: '{wallet} की विंडो अंत से पहले बंद हो गई। पूरा करने के लिए फिर से जोड़ें।',
    wallet_stopped: '{wallet} अंत से पहले रुक गया। फिर से कोशिश करें।',
    answer_stopped: 'जवाब {wallet} में रोक दिया गया। जब तैयार हों, फिर से पूछें।',
    wallet_updated: '{wallet} अपडेट हो गया। इसे इस्तेमाल करते रहने के लिए यह पेज फिर से लोड करें।',
    wallet_error: '{wallet} जवाब नहीं दे सका। थोड़ी देर में फिर से कोशिश करें।',
    dictation_unavailable:
      '{account} बोलकर लिखना नहीं ले सकता। अपना सवाल टाइप करें, या {wallet} में बोलकर लिखने वाला ' +
      'खाता चुनें।',
    site_tools_failed: 'इस साइट के टूल जवाब नहीं दे रहे हैं। थोड़ी देर में फिर से कोशिश करें।',
    tool_images_unsupported:
      '{account} वे छवियाँ नहीं देख सकता जो इस साइट के टूल ने लौटाईं। {wallet} में ऐसा मॉडल चुनें ' +
      'जो छवियाँ पढ़ता हो, फिर कोशिश करें।',
  },
  local: {
    approval_needed: 'TensorPass को इस साइट के लिए आपकी स्वीकृति चाहिए। स्वीकृति देने के लिए TensorPass नोटिफ़िकेशन पर टैप करें।',
    wallet_window_closed: 'TensorPass अंत से पहले बंद हो गया। पूरा करने के लिए Use TensorPass पर फिर से टैप करें।',
    wallet_stopped: 'TensorPass ने इस फ़ोन पर जवाब देना बंद कर दिया। TensorPass खोलें, फिर कोशिश करें।',
  },
  web: {
    plan_inactive: 'आपका TensorPass प्लान सक्रिय नहीं है। इसे इस्तेमाल करते रहने के लिए एक प्लान चुनें।',
    plan_budget_spent:
      'आपके TensorPass प्लान ने इस महीने का बजट इस्तेमाल कर लिया है। बड़े प्लान पर जाएँ, या अगले महीने ' +
      'तक प्रतीक्षा करें।',
    plan_level_not_included: 'आपके TensorPass प्लान में बुद्धिमत्ता का यह स्तर शामिल नहीं है। इसे इस्तेमाल करने के लिए बड़े प्लान पर जाएँ।',
    account_signed_out: '{account} ने आपको साइन आउट कर दिया। साइन इन करने के लिए अपना AI फिर से जोड़ें।',
    account_no_credit:
      'आपके {account} खाते में क्रेडिट नहीं बचा है। https://openrouter.ai/settings/credits पर क्रेडिट ' +
      'जोड़ें, या दूसरा खाता जोड़ने के लिए साइन आउट करें।',
    account_limit: '{account} अभी अपनी उपयोग सीमा तक पहुँच गया है। बाद में फिर से कोशिश करें।',
    model_unavailable: '{account} वह मॉडल नहीं देता जो यह साइट इस्तेमाल करती है। दूसरा खाता जोड़ें, या बाद में कोशिश करें।',
    provider_refused: '{account} इस सवाल का जवाब नहीं दे सका। थोड़ी देर में फिर से कोशिश करें।',
    dictation_unavailable: '{account} बोलकर लिखना नहीं ले सकता। इसके बजाय अपना सवाल टाइप करें।',
    tool_images_unsupported: '{account} वे छवियाँ नहीं देख सकता जो इस साइट के टूल ने लौटाईं। ऐसा सवाल पूछें जिसे छवियों की ज़रूरत न हो।',
  },
  generic: 'कुछ गलत हो गया। थोड़ी देर में फिर से कोशिश करें।',
};
