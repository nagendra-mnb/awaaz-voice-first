const copy = {
  'en-IN': {
    welcome: 'Namaste! What’s happening in your neighborhood? You can speak naturally — I’m listening.',
    placeholder: 'Type what’s on your mind…', speak: 'Tap to speak', listening: 'Listening…',
    heard: 'I heard you. Let me make that easier to act on.',
    confirm: (kind, ref) => `I’ve drafted a ${kind} report for you. Reference ${ref}. In a real service, you’d review it before it was sent. Want to add a nearby landmark?`,
    generic: 'Thanks for telling me. Could you share a nearby landmark so the right team can find it?',
    unsupported: 'Voice input isn’t available in this browser. You can type here instead.',
    denied: 'I couldn’t access the microphone. Check your browser permission, or type your message instead.',
    notheard: 'I didn’t catch that. Please try again or type your message.',
    error: 'The AI assistant is unavailable right now. Please try again in a moment.',
    broken: 'streetlight', water: 'water', road: 'road', trash: 'waste'
  },
  'hi-IN': {
    welcome: 'नमस्ते! आपके इलाके में क्या हो रहा है? आप आराम से अपनी भाषा में बताइए — मैं सुन रहा हूँ।',
    placeholder: 'अपनी बात यहाँ लिखें…', speak: 'बोलने के लिए टैप करें', listening: 'सुन रहा हूँ…',
    heard: 'मैंने आपकी बात सुनी। चलिए, इसे सही टीम तक पहुँचाने लायक बनाते हैं।',
    confirm: (kind, ref) => `आपकी ${kind} की शिकायत तैयार है। संदर्भ संख्या ${ref}। असली सेवा में भेजने से पहले आप इसे देख पाएँगे। क्या कोई पास की पहचान वाली जगह जोड़ना चाहेंगे?`,
    generic: 'बताने के लिए धन्यवाद। सही टीम को जगह ढूँढने में मदद के लिए कोई पास की पहचान बताइए।',
    unsupported: 'इस ब्राउज़र में आवाज़ से लिखना उपलब्ध नहीं है। आप यहाँ टाइप कर सकते हैं।',
    denied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र की अनुमति जाँचें या अपना संदेश टाइप करें।',
    notheard: 'मैं सुन नहीं पाया। फिर से बोलें या अपना संदेश टाइप करें।',
    error: 'AI सहायक अभी उपलब्ध नहीं है। थोड़ी देर बाद फिर कोशिश करें।',
    broken: 'स्ट्रीटलाइट', water: 'पानी', road: 'सड़क', trash: 'कचरा'
  },
  'ta-IN': {
    welcome: 'வணக்கம்! உங்கள் பகுதியில் என்ன நடக்கிறது? இயல்பாகப் பேசுங்கள் — நான் கேட்கிறேன்.',
    placeholder: 'உங்கள் கருத்தை எழுதுங்கள்…', speak: 'பேசத் தொடுங்கள்', listening: 'கேட்கிறேன்…',
    heard: 'நீங்கள் சொன்னது புரிந்தது. இதைச் சரியான குழுவிடம் கொண்டு செல்லலாம்.',
    confirm: (kind, ref) => `${kind} புகார் தயார். குறிப்பு எண் ${ref}. உண்மையான சேவையில் அனுப்புவதற்கு முன் நீங்கள் சரிபார்க்கலாம். அருகிலுள்ள அடையாளத்தைச் சேர்க்கலாமா?`,
    generic: 'சொன்னதற்கு நன்றி. சரியான குழு இடத்தைக் கண்டுபிடிக்க அருகிலுள்ள அடையாளத்தைச் சொல்ல முடியுமா?',
    unsupported: 'இந்த உலாவியில் குரல் உள்ளீடு இல்லை. இங்கே தட்டச்சு செய்யலாம்.',
    denied: 'மைக்ரோஃபோனை அணுக முடியவில்லை. அனுமதியைச் சரிபார்க்கவும் அல்லது தட்டச்சு செய்யவும்.',
    notheard: 'எனக்குச் சரியாகக் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது தட்டச்சு செய்யவும்.',
    error: 'AI உதவியாளர் இப்போது கிடைக்கவில்லை. சிறிது நேரம் கழித்து முயற்சிக்கவும்.',
    broken: 'தெருவிளக்கு', water: 'தண்ணீர்', road: 'சாலை', trash: 'குப்பை'
  },
  'bn-IN': {
    welcome: 'নমস্কার! আপনার এলাকায় কী ঘটছে? স্বাভাবিকভাবে বলুন — আমি শুনছি।',
    placeholder: 'আপনার কথা লিখুন…', speak: 'বলতে ট্যাপ করুন', listening: 'শুনছি…',
    heard: 'আপনার কথা বুঝেছি। চলুন, বিষয়টি সঠিক দলের কাছে পৌঁছে দিই।',
    confirm: (kind, ref) => `আপনার ${kind}-এর রিপোর্ট তৈরি। রেফারেন্স ${ref}। আসল পরিষেবায় পাঠানোর আগে আপনি দেখে নিতে পারবেন। কাছাকাছি কোনো পরিচিত জায়গা যোগ করবেন?`,
    generic: 'জানানোর জন্য ধন্যবাদ। সঠিক দলকে জায়গাটি খুঁজে পেতে কাছাকাছি কোনো পরিচিত জায়গার নাম বলবেন?',
    unsupported: 'এই ব্রাউজারে ভয়েস ইনপুট নেই। আপনি এখানে লিখতে পারেন।',
    denied: 'মাইক্রোফোন ব্যবহার করা গেল না। অনুমতি যাচাই করুন বা লিখে জানান।',
    notheard: 'আমি বুঝতে পারিনি। আবার চেষ্টা করুন বা লিখে জানান।',
    error: 'AI সহকারী এখন পাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।',
    broken: 'রাস্তার বাতি', water: 'জল', road: 'রাস্তা', trash: 'আবর্জনা'
  }
};

const language = document.querySelector('#language');
const chatBody = document.querySelector('#chatBody');
const input = document.querySelector('#messageInput');
const micButton = document.querySelector('#micButton');
const micLabel = micButton.querySelector('.mic-label');
const suggestions = document.querySelector('#suggestions');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let busy = false;
let aiMode = false;
const conversation = [];
const modeLabel = document.querySelector('#modeLabel');

function strings() { return copy[language.value] || copy['en-IN']; }

function addMessage(text, from = 'assistant') {
  const row = document.createElement('div');
  row.className = `message-row ${from === 'user' ? 'user-row' : ''}`;
  if (from !== 'user') {
    const avatar = document.createElement('div');
    avatar.className = 'mini-avatar';
    avatar.textContent = '◖';
    row.append(avatar);
  }
  const bubble = document.createElement('div');
  bubble.className = `bubble ${from === 'user' ? 'user-bubble' : 'assistant-bubble'}`;
  bubble.textContent = text;
  row.append(bubble);
  chatBody.append(row);
  chatBody.scrollTop = chatBody.scrollHeight;
  if (from === 'assistant' && window.speechSynthesis && language.value) {
    window.speechSynthesis.cancel();
    const spokenReply = new SpeechSynthesisUtterance(text);
    spokenReply.lang = language.value;
    spokenReply.rate = 0.96;
    window.speechSynthesis.speak(spokenReply);
  }
}

function issueKind(text) {
  const value = text.toLowerCase();
  if (/water|leak|pipe|पानी|नल|தண்ணீர்|குழாய்|জল|পাইপ/.test(value)) return strings().water;
  if (/light|lamp|बत्ती|लाइट|விளக்கு|மின்விளக்கு|বাতি/.test(value)) return strings().broken;
  if (/road|pothole|street|सड़क|गड्ढा|சாலை|சாலையில்|রাস্তা/.test(value)) return strings().road;
  if (/trash|garbage|waste|कचरा|குப்பை|கழிவு|আবর্জনা|ময়লা/.test(value)) return strings().trash;
  return null;
}

function respondTo(text) {
  if (busy || !text.trim()) return;
  busy = true;
  suggestions?.remove();
  addMessage(text.trim(), 'user');
  conversation.push({ role: 'user', content: text.trim() });
  input.value = '';
  if (aiMode) {
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language: language.value, messages: conversation })
    }).then(async response => {
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Assistant unavailable');
      addMessage(result.reply);
      conversation.push({ role: 'assistant', content: result.reply });
    }).catch(() => addMessage(strings().error)).finally(() => { busy = false; });
    return;
  }
  window.setTimeout(() => {
    const kind = issueKind(text);
    if (kind) {
      const reference = `AA-${Math.floor(1000 + Math.random() * 9000)}`;
      const reply = strings().confirm(kind, reference);
      addMessage(reply);
      conversation.push({ role: 'assistant', content: reply });
    } else {
      const reply = strings().generic;
      addMessage(reply);
      conversation.push({ role: 'assistant', content: reply });
    }
    busy = false;
  }, 650);
}

document.querySelectorAll('.suggestion').forEach(button => {
  button.addEventListener('click', () => respondTo(button.textContent));
});

document.querySelector('#sendButton').addEventListener('click', () => respondTo(input.value));
input.addEventListener('keydown', event => {
  if (event.key === 'Enter') respondTo(input.value);
});

function setLanguage() {
  const t = strings();
  document.querySelector('[data-i18n="welcome"]').textContent = t.welcome;
  input.placeholder = t.placeholder;
  micLabel.textContent = t.speak;
  if (recognition) recognition.lang = language.value;
}
language.addEventListener('change', setLanguage);

fetch('/api/status').then(response => response.ok ? response.json() : null).then(status => {
  if (!status) return;
  aiMode = status.mode === 'ai';
  modeLabel.innerHTML = aiMode ? '<i></i> AI assistant' : '<i></i> Demo mode · sample only';
}).catch(() => {});

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => {
    micButton.classList.add('listening');
    micButton.setAttribute('aria-label', strings().listening);
    micLabel.textContent = strings().listening;
  };
  recognition.onresult = event => respondTo(event.results[0][0].transcript);
  recognition.onerror = event => {
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') addMessage(strings().denied);
    else if (event.error !== 'aborted' && event.error !== 'no-speech') addMessage(strings().notheard);
  };
  recognition.onend = () => {
    micButton.classList.remove('listening');
    micButton.setAttribute('aria-label', strings().speak);
    micLabel.textContent = strings().speak;
  };
  micButton.addEventListener('click', () => {
    try {
      recognition.lang = language.value;
      recognition.start();
    } catch { /* Ignore a rapid second tap while recognition is starting. */ }
  });
} else {
  micButton.addEventListener('click', () => addMessage(strings().unsupported));
}

setLanguage();
