import React, { useMemo, useState, useEffect } from "react";

/**
 * Prompt Pravah — Bilingual (EN/HI) Mobile‑First UI Prototype v0.4
 * Added: Top This Week/Month (horizontal scroll), extra categories (Dating Tips,
 * Nearby Café, Grow Personal Brand, Social Status), wider contrast & headings.
 */

const STRINGS = {
  en: {
    appName: "Prompt Pravah",
    tagline: "Ideas that flow, results that grow.",
    sub: "Discover ready‑to‑use prompts in English & Hindi for study, work, business and life.",
    ctaExplore: "Start Exploring",
    ctaHindi: "Try in Hindi",
    searchPlaceholder: "Search prompts • UPSC plan / Café WhatsApp / Resume",
    trending: "Trending now",
    topWeek: "Top prompts this week",
    topMonth: "Top prompts this month",
    seeAll: "See all",
    categories: "Browse categories",
    saved: "Saved",
    copy: "Copy",
    copied: "Copied ✓",
    save: "Save",
    savedTo: "Saved to My Collection",
    share: "Share",
    feedbackQ: "Was this helpful?",
    yes: "Yes",
    no: "No",
    lang: "EN",
    theme: "Theme",
    view: "View",
  },
  hi: {
    appName: "प्रॉम्प्ट प्रवाह",
    tagline: "विचारों का प्रवाह, नतीजों की उड़ान।",
    sub: "पढ़ाई, काम, बिज़नेस और जीवन के लिए हिंदी‑अंग्रेज़ी में तैयार‑उपयोग प्रॉम्प्ट खोजें।",
    ctaExplore: "शुरू करें",
    ctaHindi: "हिंदी में आज़माएँ",
    searchPlaceholder: "प्रॉम्प्ट खोजें • UPSC प्लान / कैफ़े WhatsApp / रेज़्यूमे",
    trending: "ट्रेंडिंग",
    topWeek: "इस हफ्ते के लोकप्रिय प्रॉम्प्ट",
    topMonth: "इस महीने के लोकप्रिय प्रॉम्प्ट",
    seeAll: "सभी देखें",
    categories: "श्रेणियाँ",
    saved: "सेव्ड",
    copy: "कॉपी",
    copied: "कॉपी हुआ ✓",
    save: "सेव करें",
    savedTo: "मेरे संग्रह में सेव किया",
    share: "शेयर",
    feedbackQ: "क्या यह मददगार था?",
    yes: "हाँ",
    no: "नहीं",
    lang: "हि",
    theme: "थीम",
    view: "देखें",
  },
};

const CATEGORIES = [
  { key: "daily", icon: "✍️", en: "Daily Writing", hi: "दैनिक लेखन" },
  { key: "edu", icon: "📚", en: "Education & Learning", hi: "शिक्षा" },
  { key: "family", icon: "👨‍👩‍👧", en: "Family & Parenting", hi: "परिवार" },
  { key: "wellness", icon: "🧘‍♂️", en: "Self‑help & Wellness", hi: "स्व‑सहायता" },
  { key: "biz", icon: "💼", en: "Business & Productivity", hi: "व्यापार" },
  { key: "gov", icon: "🗳️", en: "Indian Govt/Legal Access", hi: "सरकारी/क़ानूनी" },
  { key: "seniors", icon: "🧠", en: "AI for Seniors", hi: "वरिष्ठ नागरिक" },
  { key: "social", icon: "📱", en: "Social Media & Content", hi: "सोशल मीडिया" },
  // NEW featured categories requested
  { key: "dating", icon: "💞", en: "Dating Tips", hi: "डेटिंग सुझाव" },
  { key: "cafe", icon: "☕", en: "Nearby Café", hi: "नज़दीकी कैफ़े" },
  { key: "brand", icon: "🚀", en: "Grow Personal Brand", hi: "पर्सनल ब्रांड बढ़ाएँ" },
  { key: "status", icon: "💬", en: "Social Status Lines", hi: "स्टेटस लाइनें" },
];

const MOCK_TRENDING = [
  { id: "t1", title: "UPSC 12‑month plan (EN/HI)", body: "You are my study coach…" },
  { id: "t2", title: "WhatsApp promo for Café", body: "Write 3 catchy promos…" },
  { id: "t3", title: "Resume bullets (Fresher)", body: "Rewrite bullets using STAR…" },
  { id: "t4", title: "YouTube Shorts ideas (Finance)", body: "Give 20 hooks…" },
];

// NEW: weekly/monthly highlight data (mock)
const MOCK_WEEK = [
  { id: "w1", title: "Dating opener (respectful)", body: "Write 5 respectful openers…" },
  { id: "w2", title: "Cafe promo WhatsApp (Hindi)", body: "Generate 4 Hindi promos…" },
  { id: "w3", title: "Personal brand: 7‑day LinkedIn plan", body: "Outline daily posts…" },
  { id: "w4", title: "Status lines: Festive", body: "Give 20 short status lines…" },
  { id: "w5", title: "Local leads: bakery", body: "List 15 nearby leads…" },
];

const MOCK_MONTH = [
  { id: "m1", title: "UPSC answer practice tracker", body: "Create a 30‑day tracker…" },
  { id: "m2", title: "Instagram Reels (education)", body: "20 hooks & scripts…" },
  { id: "m3", title: "Small biz promos (festival)", body: "Whatsapp + Insta copy…" },
  { id: "m4", title: "Seniors: simple AI guide", body: "Explain in 5 steps…" },
  { id: "m5", title: "Resume + ATS scan", body: "Rewrite bullets, score…" },
];

const MOCK_PROMPTS = {
  daily: [
    { id: "p1", title: "Professional Email – Meeting Request", body: "Draft a concise email…" },
    { id: "p2", title: "Blog Outline – Local Business", body: "Create an SEO outline…" },
  ],
  edu: [
    { id: "p3", title: "Explain Photosynthesis (Simple)", body: "Explain like I am 12…" },
    { id: "p4", title: "UPSC Answer Writing", body: "Evaluate this answer…" },
  ],
  biz: [
    { id: "p5", title: "Local Leads – Retail Shops", body: "List 20 nearby leads…" },
    { id: "p6", title: "Google Calendar – Team Plan", body: "Create a weekly plan…" },
  ],
  dating: [
    { id: "p7", title: "Respectful dating opener", body: "Write 5 openers with consent‑first tone…" },
    { id: "p8", title: "Polite decline message", body: "Craft kind refusals without ghosting…" },
  ],
  cafe: [
    { id: "p9", title: "Cafe IG captions (Hindi)", body: "20 short captions for latte art…" },
    { id: "p10", title: "GMB post – weekend offer", body: "Create a GMB post with CTA…" },
  ],
  brand: [
    { id: "p11", title: "7‑day LinkedIn plan", body: "Outline posts + hooks + CTA…" },
    { id: "p12", title: "Twitter thread starter", body: "Give 10 thread ideas…" },
  ],
  status: [
    { id: "p13", title: "Festival status lines", body: "20 short Hinglish lines…" },
    { id: "p14", title: "Motivation status", body: "20 crisp lines for Monday…" },
  ],
};

function IconBtn({ children, onClick, title }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border bg-white/95 dark:bg-slate-900/95 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition"
    >
      {children}
    </button>
  );
}

function GradientHeading({ children }) {
  return (
    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
      {children}
    </h2>
  );
}

function GlowCard({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group w-full text-left p-4 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:shadow-[0_8px_40px_-10px_rgba(99,102,241,0.45)] hover:border-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition"
    >
      {children}
    </button>
  );
}

function Pill({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="shrink-0 px-3 py-2 mr-2 mb-2 rounded-full bg-slate-100/95 dark:bg-slate-800/95 text-slate-900 dark:text-slate-100 text-sm hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition"
    >
      {children}
    </button>
  );
}

function MiniCard({ title, onClick }) {
  return (
    <button
      onClick={onClick}
      className="min-w-[240px] max-w-[280px] text-left p-4 mr-3 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:shadow-md hover:border-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition"
    >
      <div className="font-semibold text-slate-900 dark:text-slate-100 text-base line-clamp-2">{title}</div>
      <div className="mt-2 text-xs text-slate-500">Tap to open →</div>
    </button>
  );
}

function CategoryCard({ item, lang, onOpen }) {
  const label = lang === "hi" ? item.hi : item.en;
  return (
    <GlowCard onClick={onOpen}>
      <div className="flex items-center gap-3">
        <div className="text-2xl animate-[float_3s_ease-in-out_infinite]" aria-hidden>{item.icon}</div>
        <div>
          <div className="font-semibold text-slate-900 dark:text-slate-100 text-base">{label}</div>
          <div className="text-slate-500 text-xs">{item.en}</div>
        </div>
      </div>
    </GlowCard>
  );
}

function PromptCard({ data, onOpen, strings }) {
  return (
    <GlowCard onClick={onOpen}>
      <div className="font-semibold text-slate-900 dark:text-slate-100 mb-1 text-base">{data.title}</div>
      <div className="text-slate-700 dark:text-slate-300 text-sm line-clamp-2">{data.body}</div>
      <div className="mt-3 flex items-center gap-3">
        <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded border border-slate-200 dark:border-slate-700">ChatGPT</span>
        <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded border border-slate-200 dark:border-slate-700">Gemini</span>
        <span className="ml-auto text-indigo-600 dark:text-indigo-400 text-sm font-medium group-hover:translate-x-0.5 transition">{strings.view} →</span>
      </div>
    </GlowCard>
  );
}

function PromptModal({ open, onClose, prompt, strings }) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (!open) { setCopied(false); setSaved(false); } }, [open]);
  if (!open || !prompt) return null;

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(prompt.body); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };

  const handleShare = async () => {
    const text = `${prompt.title}

${prompt.body}`;
    if (navigator.share) { try { await navigator.share({ title: prompt.title, text }); } catch {} }
    else { window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank"); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 p-0 sm:p-6" role="dialog" aria-modal>
      <div className="w-full sm:max-w-2xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800">
        <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="font-extrabold text-lg sm:text-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">{prompt.title}</div>
          <button className="ml-auto text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-full px-2" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="p-4 sm:p-6">
          <pre className="whitespace-pre-wrap text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl text-sm leading-6 border border-slate-200 dark:border-slate-700">{prompt.body}</pre>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <IconBtn onClick={handleCopy} title="Copy">{copied ? strings.copied : strings.copy}</IconBtn>
            <IconBtn onClick={() => setSaved(true)} title="Save">{saved ? strings.savedTo : strings.save}</IconBtn>
            <IconBtn onClick={handleShare} title="Share">{strings.share}</IconBtn>
            <div className="ml-auto text-sm text-slate-700 dark:text-slate-300">{strings.feedbackQ}</div>
            <button className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-sm border border-slate-200 dark:border-slate-700">{strings.yes}</button>
            <button className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-sm border border-slate-200 dark:border-slate-700">{strings.no}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PromptPravahApp() {
  const [lang, setLang] = useState("hi");
  const [dark, setDark] = useState(true);
  const [query, setQuery] = useState("");
  const [openPrompt, setOpenPrompt] = useState(null);

  const strings = STRINGS[lang];
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);

  const filteredTrending = useMemo(() => {
    if (!query) return MOCK_TRENDING;
    return MOCK_TRENDING.filter(t => t.title.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <div className="min-h-dvh bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/90 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="font-extrabold tracking-tight text-xl sm:text-2xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">{strings.appName}</div>
          <div className="ml-auto flex items-center gap-2">
            <IconBtn onClick={() => setLang(lang === "hi" ? "en" : "hi")} title="Language">{strings.lang}</IconBtn>
            <IconBtn onClick={() => setDark(!dark)} title="Theme">{dark ? "🌙" : "☀️"}</IconBtn>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-screen-xl mx-auto px-4 pt-6 pb-4">
        <div className="rounded-3xl p-6 sm:p-10 border bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 overflow-hidden relative">
          {/* flowing background lines */}
          <div className="pointer-events-none absolute inset-0 opacity-25" aria-hidden>
            <svg className="w-full h-full animate-pulse" viewBox="0 0 800 400" preserveAspectRatio="none">
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop stopColor="#6366F1" offset="0%"/>
                  <stop stopColor="#06B6D4" offset="100%"/>
                </linearGradient>
              </defs>
              <path d="M0,200 C200,120 300,260 500,180 C650,120 700,230 800,200" stroke="url(#g)" strokeWidth="6" fill="none" />
              <path d="M0,240 C220,160 320,300 520,200 C670,150 730,250 800,240" stroke="url(#g)" strokeWidth="4" fill="none" />
            </svg>
          </div>
          <div className="relative">
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent drop-shadow">
              {strings.tagline}
            </h1>
            <p className="mt-3 sm:mt-4 text-slate-800 dark:text-slate-300 max-w-2xl text-base sm:text-lg">
              {strings.sub}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#categories" className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">{strings.ctaExplore}</a>
              <button className="px-5 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm sm:text-base hover:bg-slate-50 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500" onClick={() => lang !== "hi" && setLang("hi")}>{strings.ctaHindi}</button>
            </div>
            {/* Search */}
            <div className="mt-6 sm:mt-8 relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={strings.searchPlaceholder}
                className="w-full px-4 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm sm:text-base shadow-inner focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700">🎙️</button>
            </div>
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-between mb-2">
          <GradientHeading>{strings.trending}</GradientHeading>
        </div>
        <div className="flex overflow-x-auto no-scrollbar pb-2 -mx-1">
          {filteredTrending.map((t) => (
            <Pill key={t.id} onClick={() => setOpenPrompt(t)}>{t.title}</Pill>
          ))}
        </div>
      </section>

      {/* NEW: Top This Week (horizontal scroll) */}
      <section className="max-w-screen-xl mx-auto px-4 mt-4">
        <div className="flex items-center justify-between mb-2">
          <GradientHeading>{strings.topWeek}</GradientHeading>
          <button className="text-sm text-indigo-600 dark:text-indigo-400">{strings.seeAll}</button>
        </div>
        <div className="flex overflow-x-auto no-scrollbar pb-2 -mx-1">
          {MOCK_WEEK.map((w) => (
            <MiniCard key={w.id} title={w.title} onClick={() => setOpenPrompt(w)} />
          ))}
        </div>
      </section>

      {/* NEW: Top This Month (horizontal scroll) */}
      <section className="max-w-screen-xl mx-auto px-4 mt-4">
        <div className="flex items-center justify-between mb-2">
          <GradientHeading>{strings.topMonth}</GradientHeading>
          <button className="text-sm text-indigo-600 dark:text-indigo-400">{strings.seeAll}</button>
        </div>
        <div className="flex overflow-x-auto no-scrollbar pb-2 -mx-1">
          {MOCK_MONTH.map((m) => (
            <MiniCard key={m.id} title={m.title} onClick={() => setOpenPrompt(m)} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-screen-xl mx-auto px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <GradientHeading>{strings.categories}</GradientHeading>
        </div>
        {/* Scrollable row of featured categories */}
        <div className="flex overflow-x-auto no-scrollbar pb-2 -mx-1 mb-3">
          {["dating","cafe","brand","status"].map(key => {
            const c = CATEGORIES.find(x => x.key === key);
            return (
              <button key={key} className="min-w-[200px] mr-3 p-4 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-left hover:border-indigo-400">
                <div className="text-2xl" aria-hidden>{c.icon}</div>
                <div className="mt-1 font-semibold text-slate-900 dark:text-slate-100">{c.en}</div>
                <div className="text-xs text-slate-500">{c.hi}</div>
              </button>
            );
          })}
        </div>
        {/* Full category grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {CATEGORIES.map(cat => (
            <CategoryCard key={cat.key} item={cat} lang={lang} onOpen={() => { /* route to category page later */ }} />
          ))}
        </div>
      </section>

      {/* Sample prompt lists (Daily/Edu/Biz + new) */}
      <section className="max-w-screen-xl mx-auto px-4 mt-6 space-y-5">
        {Object.entries(MOCK_PROMPTS).map(([key, arr]) => (
          <div key={key}>
            <h3 className="mb-2 text-slate-900 dark:text-slate-100 font-bold capitalize text-base sm:text-lg">{key}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {arr.map(p => (
                <PromptCard key={p.id} data={p} onOpen={() => setOpenPrompt(p)} strings={STRINGS[lang]} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Bottom Navigation (mobile) */}
      <nav className="fixed bottom-3 inset-x-0 mx-auto max-w-md px-3">
        <div className="grid grid-cols-4 gap-2 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg backdrop-blur">
          {[
            { k: "home", l: "Home", i: "🏠" },
            { k: "discover", l: "Discover", i: "🔎" },
            { k: "saved", l: strings.saved, i: "⭐" },
            { k: "profile", l: "Profile", i: "👤" },
          ].map(x => (
            <button key={x.k} className="py-2 text-sm text-slate-900 dark:text-slate-100 flex flex-col items-center gap-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500">
              <span aria-hidden className="text-lg">{x.i}</span>
              <span>{x.l}</span>
            </button>
          ))}
        </div>
      </nav>

      <footer className="max-w-screen-xl mx-auto px-4 py-16 text-slate-700 dark:text-slate-300 text-sm">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
          <span>© {new Date().getFullYear()} {strings.appName}</span>
          <span>•</span>
          <a href="#" className="hover:underline">About</a>
          <a href="#" className="hover:underline">Help</a>
          <a href="#" className="hover:underline">Privacy</a>
        </div>
      </footer>

      <PromptModal open={!!openPrompt} onClose={() => setOpenPrompt(null)} prompt={openPrompt} strings={STRINGS[lang]} />
    </div>
  );
}
