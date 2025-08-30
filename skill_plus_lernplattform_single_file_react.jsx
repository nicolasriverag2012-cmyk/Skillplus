import React, { useEffect, useState } from "react";

// SkillPlus - Single-file React app (TailwindCSS assumed in host project)
// Default export a React component. Modern, clean, 2070-like UI, mostly white (95%) with 5% black accents.

// ---------- DATA ----------
// 100 school/uni topics (Kernfächer)
const SCHOOL_TOPICS = [
  "Mathematik: Algebra",
  "Mathematik: Geometrie",
  "Mathematik: Analysis (Grundlagen)",
  "Mathematik: Stochastik & Statistik",
  "Physik: Mechanik",
  "Physik: Elektromagnetismus (Grundlagen)",
  "Physik: Thermodynamik",
  "Chemie: Allgemeine Chemie",
  "Chemie: Organische Grundlagen",
  "Biologie: Zellbiologie",
  "Biologie: Genetik",
  "Informatik: Programmiergrundlagen",
  "Informatik: Datenstrukturen & Algorithmen",
  "Informatik: Webtechnologien",
  "Informatik: Datenbanken",
  "Geschichte: Alte Welt",
  "Geschichte: Neuzeit",
  "Geographie: Physische Geographie",
  "Geographie: Humangeographie",
  "Literatur: Einführung in literarische Texte",
  "Sprachwissenschaft: Grammatik & Stil",
  "Deutsch: Aufsatz & Ausdruck",
  "Englisch: Allgemeinwissen & Conversation",
  "Englisch: Business English",
  "Latein: Grundbegriffe",
  "Philosophie: Denken lernen",
  "Psychologie: Einführung",
  "Soziologie: Grundlagen",
  "Wirtschaft: Betriebswirtschaft",
  "Wirtschaft: Volkswirtschaft",
  "Recht: Grundlagen des Rechts",
  "Statistik: Deskriptive Statistik",
  "Statistik: Inferenzstatistik",
  "Mathematik: Lineare Algebra",
  "Mathematik: Numerische Methoden",
  "Fremdsprache: Spanisch A1-A2",
  "Fremdsprache: Französisch A1-A2",
  "Kunstgeschichte: Epochenüberblick",
  "Musik: Theorie-Grundlagen",
  "Informatik: Maschinelles Lernen - Einstieg",
  "Informatik: Sicherheit & Privacy Basics",
  "Design: Grundlagen des visuellen Designs",
  "Technik: Elektronik einfach erklärt",
  "Robotik: Grundlagen",
  "Statik & Konstruktion: Grundlagen",
  "Energie: Erneuerbare Energien Einführung",
  "Medienkunde: Journalismus-Grundlagen",
  "Medizin: Anatomie - Basis",
  "Pflegewissenschaft: Basics",
  "Umweltwissenschaften: Ökosysteme",
  "Mathematik: Differentialgleichungen (Einführung)",
  "Datenanalyse: Excel-Grundlagen (uni-nah)",
  "Datenanalyse: R-/Python-Einstieg",
  "Logik & Argumentation",
  "Künstliche Intelligenz: Ethik & Gesellschaft",
  "Projektmanagement: Basics",
  "Entrepreneurship: Idee bis Prototyp",
  "Kommunikation: Präsentationstechniken",
  "Kommunikation: Rhetorik",
  "Statistik: Zeitreihen - Einführung",
  "Geologie: Grundlagen",
  "Astronomie: Sterne & Planeten",
  "Biochemie: Grundlagen",
  "Mikrobiologie: Einführung",
  "Biotechnologie: Grundlagen",
  "Ökonomie: Mikroökonomie Grundlagen",
  "Ökonomie: Makroökonomie Grundlagen",
  "Marktforschung: Einführung",
  "Ernährungswissenschaft: Grundlagen",
  "Sportwissenschaft: Trainingsprinzipien",
  "Pädagogik: Lernpsychologische Grundlagen",
  "Methodenlehre: Wissenschaftliches Arbeiten",
  "Qualitätsmanagement: Grundlagen",
  "Statistik: Wahrscheinlichkeitsrechnung",
  "Mathematik: Kombinatorik",
  "Informatik: Compiler & Interpreter Überblick",
  "Medienproduktion: Video & Ton - Grundlagen",
  "Fotografie: Grundlagen",
  "Design: Typografie",
  "Grafik: Vektoren vs Raster",
  "Datenvisualisierung: Prinzipien",
  "Ethik: Technikethik",
  "Sprachpraxis: Übersetzen Grundprinzipien",
  "Kulturwissenschaften: Globalisierung",
  "Sozialpolitik: Einführung",
  "Statistik: Umfragen auswerten",
  "Informatik: Betriebssysteme Grundideen",
  "Netzwerke: Grundlagen",
  "Datenkommunikation: Protokolle einfach erklärt",
  "Biologie: Evolution einfach erklärt",
  "Chemie: Reaktionsmechanismen (Basics)",
  "Mathematik: Optimierung - Grundlagen",
  "Wirtschaftsinformatik: Digitale Geschäftsmodelle",
  "Rechtskunde: Datenschutz & DSGVO - Basis",
  "Publizistik: Medienrecht - Basis",
  "Sprachgeschichte: Deutsch im Wandel",
];

// 100 practical computer-based skills
const SKILLS = [
  "Videos schneiden (CapCut-Stil)",
  "Social-Media-Shorts erstellen",
  "Audio-Podcasts produzieren",
  "Bildbearbeitung (Photoshop-ähnlich)",
  "Grafikdesign mit Vektoren (Illustrator-ähnlich)",
  "Präsentationen designen (PowerPoint/Keynote)",
  "Excel & Tabellenautomation (Pivot, Formeln)",
  "Datenvisualisierung mit Tools",
  "Einführung in KI-Tools & Prompting",
  "ChatGPT & Co. produktiv nutzen",
  "Automatisierung mit No-Code-Tools",
  "Webseiten bauen (No-Code & HTML/CSS)",
  "Grundlagen von JavaScript & Interaktivität",
  "WordPress-Seite einrichten",
  "Dropshipping starten: Grundlagen",
  "Onlineshop mit Shop-Systemen aufbauen",
  "E-Mail-Marketing Basics",
  "SEO-Grundlagen (Suchmaschinenoptimierung)",
  "Content-Strategie für kleine Unternehmen",
  "Online-Kurse erstellen",
  "Livestreaming Basics (OBS-ähnlich)",
  "Greenscreen-Effekte realisieren",
  "Animationen erstellen (Basis)",
  "3D-Modellierung - Einstieg",
  "3D-Druck & Vorbereitung",
  "CAD-Grundlagen (Einführung)",
  "Grundlagen der Bild- und Ton-Mischung",
  "Video-Transcoding & Formate erklären",
  "Aufnahme-Technik: Licht & Ton",
  "Schnitttechniken: Jump Cuts & Continuity",
  "Shortcut-Optimierung: schneller arbeiten",
  "Dateimanagement & Backup-Strategien",
  "Remote-Zusammenarbeit (Tools & Etikette)",
  "Screencasts erstellen (Tutorials)",
  "UX-Grundlagen: Nutzerzentrierte Gestaltung",
  "Customer Support Tools (Helpdesk) nutzen",
  "CRM Basics (Kundenmanagement)",
  "Online-Zahlungen sicher einrichten",
  "Grundlagen des digitalen Marketings",
  "A/B-Testing & Conversion Basics",
  "Datenanalyse: Google Analytics Einstieg",
  "App-Prototyping mit Tools",
  "Mobile-Optimierung für Seiten",
  "Security Basics: sichere Passwörter & 2FA",
  "Privacy by Design - einfach erklärt",
  "Sitemap & Informationsarchitektur",
  "Design Thinking: Problemlösen",
  "Einfache Chatbots bauen (No-Code)",
  "KI-gestützte Bildgenerierung verstehen",
  "Prompt Engineering: guter Promptbau",
  "Voiceover aufnehmen & bearbeiten",
  "Untertitel & Transkription erstellen",
  "Performance-Optimierung von Webseiten",
  "Barrierefreiheit im Web (Basics)",
  "Microcopy & Interface-Text schreiben",
  "Produktfotografie für Webseiten",
  "Verkaufen via Social Commerce",
  "Affiliate-Marketing Grundlagen",
  "Online-Recht: Impressum & AGB-Grundlagen",
  "Datenbanken erstellen mit Airtable",
  "APIs verstehen & einfache Nutzung",
  "Markdown & einfache Dokumentation",
  "Versionierung mit Git (Basis)",
  "Einführung in Python für Automatisierung",
  "Einführung in SQL für Abfragen",
  "No-Code App-Bau mit Glide oder Bubble",
  "Einfache Game-Design-Konzepte",
  "Digitale Portfolios erstellen",
  "Newsletter aufbauen und pflegen",
  "Kunden-Interviews durchführen",
  "Web-Analytics-Reports erstellen",
  "Virtuelle Events planen",
  "Online-Branding Basics",
  "Canvas-Design-Workflows (ähnlich Canva)",
  "KI-Tools für Transkription nutzen",
  "Datenanreicherung & Cleansing",
  "Produktivitätstechniken (Digital)",
  "Automatisierte Workflows mit Zapier/Integromat",
  "Einfache AR-Filter erstellen (Einführung)",
  "Digitale Signaturen & Authentifizierung",
  "Crossposting & Content-Recycling",
  "Foto-Retusche für Einsteiger",
  "Kopiertexte schreiben: Basics",
  "Micro-Entrepreneurship online starten",
  "Grundlagen Video Monetization",
  "NFT & Blockchain Basics - Verständnis",
  "KI für Bildmanipulation: Verantwortungsvoll nutzen",
  "Produktionsplan & Checklisten erstellen",
  "Grundlagen der Hardware-Optimierung (PC)",
  "Einfache Datenpipelines bauen (Konzept)",
];

// Helper: generate micro-lessons for a topic (default 8 lessons, each 1-5 minutes)
function generateLessons(topicName, count = 8) {
  const base = [
    "Einführung",
    "Warum das wichtig ist",
    "Grundbegriffe",
    "Erste Schritte",
    "Praxisübung",
    "Tipps & Abkürzungen",
    "Fehlervermeidung",
    "Nächste Schritte",
  ];
  const lessons = [];
  for (let i = 0; i < count; i++) {
    const title = base[i % base.length] + (i >= base.length ? ` (Teil ${Math.floor(i / base.length) + 1})` : "");
    const duration = 1 + Math.floor(Math.random() * 5); // 1-5 min
    lessons.push({ id: `${topicName}-${i}`, title, duration, completed: false });
  }
  return lessons;
}

// Build catalog combining school topics and skills
const CATALOG = [
  ...SCHOOL_TOPICS.map((t) => ({ type: "school", name: t, icon: null, lessons: generateLessons(t, 8) })),
  ...SKILLS.map((t) => ({ type: "skill", name: t, icon: null, lessons: generateLessons(t, 10) })),
];

// ---------- UI COMPONENT ----------
export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("skillplus_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [view, setView] = useState(user ? "home" : "accounts");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [catalog] = useState(CATALOG);
  const [filter, setFilter] = useState("all");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [language, setLanguage] = useState(() => (user && user.language) || "de");
  const [trialActive, setTrialActive] = useState(() => {
    const t = localStorage.getItem("skillplus_trial");
    return t ? JSON.parse(t) : { started: false };
  });

  useEffect(() => {
    localStorage.setItem("skillplus_user", JSON.stringify(user));
  }, [user]);

  // mark lesson complete
  function toggleLessonComplete(topicName, lessonId) {
    const stored = JSON.parse(localStorage.getItem("skillplus_progress") || "{}");
    stored[lessonId] = !stored[lessonId];
    localStorage.setItem("skillplus_progress", JSON.stringify(stored));
    // trigger re-render
    setSelectedTopic({ ...selectedTopic });
  }

  function isLessonComplete(lessonId) {
    const stored = JSON.parse(localStorage.getItem("skillplus_progress") || "{}");
    return !!stored[lessonId];
  }

  function startTrial() {
    const start = new Date().toISOString();
    localStorage.setItem("skillplus_trial", JSON.stringify({ started: true, start }));
    setTrialActive({ started: true, start });
  }

  function createNewAccount(name, avatarEmoji, source) {
    const newUser = { name, avatar: avatarEmoji || "🙂", source: source || "website", language };
    setUser(newUser);
    setView("home");
  }

  // simple Avatar picker
  const AVATAR_OPTIONS = ["🙂", "😎", "🧑‍💻", "🧑‍🎨", "🧑‍🔧", "🧑‍🔬", "🧓", "👩‍🦳"];

  // Pricing: 30-day free trial then €1 per topic (mock checkout)
  function purchaseTopic(topic) {
    alert(`Du kaufst das Thema: ${topic.name} für 1 € (Mock).\nDanke!`);
  }

  // small UI pieces
  function AccountsView() {
    const existing = [
      { name: "Anna (Demo)", avatar: "🧑‍💻", source: "Demo" },
      { name: "Michael (Demo)", avatar: "🧑‍🏫", source: "Demo" },
    ];
    const [newName, setNewName] = useState("");
    const [avatar, setAvatar] = useState(AVATAR_OPTIONS[0]);
    const [source, setSource] = useState("");
    return (
      <div className="min-h-screen p-6 bg-white text-gray-900">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <h1 className="text-3xl font-bold mb-2">Willkommen bei SkillPlus</h1>
            <p className="mb-6 opacity-80">Erweitere deine Horizonte — lerne neue digitale Fähigkeiten von Grund auf, in kurzen Kapiteln.</p>

            <div className="bg-gray-50 p-4 rounded-2xl shadow-sm">
              <h2 className="font-semibold mb-2">Bestehende Konten</h2>
              <div className="flex gap-3">
                {existing.map((e) => (
                  <button
                    key={e.name}
                    onClick={() => { setUser(e); setView("home"); }}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/60"
                  >
                    <div className="text-2xl">{e.avatar}</div>
                    <div>
                      <div className="font-medium">{e.name}</div>
                      <div className="text-xs opacity-60">{e.source}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 bg-white p-6 rounded-2xl border">
              <h2 className="text-xl font-semibold mb-2">Neues Konto erstellen</h2>
              <label className="block text-sm mb-1">Name</label>
              <input value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full p-2 rounded border" />
              <label className="block text-sm mt-3 mb-1">Avatar</label>
              <div className="flex gap-2 mb-3">
                {AVATAR_OPTIONS.map((a) => (
                  <button key={a} onClick={() => setAvatar(a)} className={`p-2 rounded-full ${avatar===a? 'ring-2 ring-black/20':''}`}>{a}</button>
                ))}
              </div>
              <label className="block text-sm mb-1">Woher kennst du SkillPlus?</label>
              <input value={source} onChange={(e) => setSource(e.target.value)} className="w-full p-2 rounded border" />
              <div className="flex gap-3 mt-4">
                <button onClick={() => createNewAccount(newName || 'Neuer Nutzer', avatar, source)} className="px-4 py-2 rounded bg-black text-white">Konto erstellen</button>
                <button onClick={() => startTrial()} className="px-4 py-2 rounded border">30 Tage testen</button>
              </div>
            </div>

            <div className="mt-6 prose max-w-none">
              <h3>Erweitere deine Horizonte</h3>
              <p>Werde die klügste Person im Raum — Schritt für Schritt. Unsere Lektionen sind kurz (1–5 Minuten), praxisorientiert und von Null beginnend. Für Einsteiger ab 12 bis 99 geeignet.</p>
              <p>Die Inhalte sind modern, visuell und so realitätsnah wie möglich: z.B. ein CapCut-ähnliches Schnittfenster für Videoschnitt-Übungen.</p>
            </div>
          </div>

          <aside className="p-4 rounded-xl border bg-white/90">
            <div className="flex flex-col gap-3">
              <button onClick={() => { setView('topics'); }} className="px-3 py-2 rounded bg-black text-white">Themen</button>
              <button onClick={() => setSettingsOpen(true)} className="px-3 py-2 rounded border">Einstellungen</button>
              <div className="mt-4 text-sm opacity-80">30 Tage gratis • Danach 1 € pro Thema</div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  function HomeView() {
    return (
      <div className="min-h-screen p-6 bg-white text-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-6 gap-6">
          <main className="col-span-5">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="text-4xl">{user?.avatar}</div>
                <div>
                  <div className="text-xl font-bold">Hallo {user?.name || 'Nutzer'}</div>
                  <div className="text-sm opacity-70">Willkommen zurück — wähle ein Thema oder starte dein tägliches Mini-Lernmodul.</div>
                </div>
              </div>
              <div>
                <button onClick={() => setView('topics')} className="px-4 py-2 rounded bg-black text-white">Themen entdecken</button>
              </div>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-3">Empfohlene Themen</h2>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {catalog.slice(0, 8).map((t) => (
                  <article key={t.name} className="p-4 rounded-xl border bg-white/95 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black/5 text-2xl">📘</div>
                      <div>
                        <div className="font-medium">{t.name}</div>
                        <div className="text-xs opacity-60">{t.lessons.length} Mini-Lektionen</div>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button onClick={() => { setSelectedTopic(t); setView('topic'); }} className="px-3 py-1 rounded border">Ansehen</button>
                      <button onClick={() => purchaseTopic(t)} className="px-3 py-1 rounded bg-black text-white">1 €</button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-3">Kurz & bündig</h2>
              <p className="opacity-70">Jedes Kapitel dauert 1–5 Minuten. Nach dem Abschluss erscheint ein kleines Sternchen, damit du deinen Fortschritt siehst.</p>
            </section>
          </main>

          <aside className="col-span-1 p-4 rounded-xl border bg-white/95">
            <div className="text-sm">Einstellungen</div>
            <div className="mt-3">
              <button onClick={() => setSettingsOpen(true)} className="w-full px-3 py-2 rounded border">Öffne Einstellungen</button>
            </div>
            <div className="mt-4 text-xs opacity-70">Sprache: {language === 'de' ? 'Deutsch' : 'English'}</div>
          </aside>
        </div>
      </div>
    );
  }

  function TopicsView() {
    const topicsToShow = catalog.filter((c) => (filter === 'all' ? true : c.type === filter));
    return (
      <div className="min-h-screen p-6 bg-white text-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Themen</h1>
            <div className="flex gap-2">
              <select value={filter} onChange={(e) => setFilter(e.target.value)} className="p-2 border rounded">
                <option value="all">Alle</option>
                <option value="school">Schule/Uni</option>
                <option value="skill">Fähigkeiten</option>
              </select>
              <button onClick={() => setView('home')} className="px-3 py-2 rounded border">Zurück</button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {topicsToShow.map((t) => (
              <div key={t.name} className="flex flex-col items-center gap-3 p-4 rounded-2xl border bg-white/95">
                <button onClick={() => { setSelectedTopic(t); setView('topic'); }} className="w-28 h-28 rounded-full flex items-center justify-center text-3xl bg-black/5">
                  {/* use a simple svg icon based on type */}
                  {t.type === 'school' ? '📚' : '🛠️'}
                </button>
                <div className="text-center text-sm font-medium">{t.name}</div>
                <div className="text-xs opacity-60">{t.lessons.length} Kapitel</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  function TopicView() {
    if (!selectedTopic) return <div className="p-6">Kein Thema ausgewählt</div>;
    const lessons = selectedTopic.lessons;
    return (
      <div className="min-h-screen p-6 bg-white text-gray-900">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl bg-black/5">{selectedTopic.type === 'school' ? '📘' : '⚙️'}</div>
              <div>
                <h1 className="text-2xl font-bold">{selectedTopic.name}</h1>
                <div className="text-sm opacity-70">Jedes Kapitel: 1–5 Minuten • Für 12–99 geeignet</div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => purchaseTopic(selectedTopic)} className="px-4 py-2 rounded bg-black text-white">1 €</button>
              <button onClick={() => setView('topics')} className="px-4 py-2 rounded border">Zurück</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lessons.map((l) => (
              <div key={l.id} className="p-4 rounded-xl border flex items-center justify-between">
                <div>
                  <div className="font-medium">{l.title}</div>
                  <div className="text-xs opacity-60">Dauer: {l.duration} Min.</div>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => toggleLessonComplete(selectedTopic.name, l.id)} className="px-3 py-1 rounded border">{isLessonComplete(l.id) ? '⭐' : '✓'}</button>
                  <button onClick={() => alert('Lektion starten — hier würde das Lern-Modul starten (Mock).')} className="px-3 py-1 rounded bg-black text-white">Starten</button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 prose max-w-none">
            <h3>So funktioniert's</h3>
            <p>Kurze Lektionen, einfache Sprache — wir erklären Themen so, als würden wir es einem jungen Lernenden beibringen, aber respektvoll und ohne zu vereinfachen. Ideal für Lernende zwischen 12 und 99 Jahren.</p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-2">CapCut-ähnlicher Übungsraum (Mock)</h3>
            <div className="border rounded-xl p-4 bg-white/95">
              <div className="h-40 rounded bg-black/5 flex items-center justify-center">[Mock: Videoeditor UI — Timeline, Vorschau, Schnittwerkzeuge]</div>
              <div className="mt-3 text-sm opacity-70">In echten Lektionen ist dieser Editor interaktiv und simuliert CapCut-Workflows, mit Schritt-für-Schritt-Hinweisen.</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function SettingsModal() {
    const [name, setName] = useState(user?.name || "");
    const [avatar, setAvatar] = useState(user?.avatar || AVATAR_OPTIONS[0]);
    const [lang, setLang] = useState(language);

    function save() {
      setUser((u) => ({ ...(u || {}), name, avatar, language: lang }));
      setLanguage(lang);
      setSettingsOpen(false);
    }

    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/30 p-4">
        <div className="bg-white rounded-2xl p-6 w-full max-w-lg">
          <h2 className="text-xl font-semibold mb-3">Einstellungen</h2>
          <label className="block text-sm mb-1">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 rounded border mb-3" />
          <label className="block text-sm mb-1">Avatar</label>
          <div className="flex gap-2 mb-3">
            {AVATAR_OPTIONS.map((a) => (
              <button key={a} onClick={() => setAvatar(a)} className={`p-2 rounded-full ${avatar===a? 'ring-2 ring-black/20':''}`}>{a}</button>
            ))}
          </div>
          <label className="block text-sm mb-1">Sprache</label>
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="w-full p-2 rounded border mb-4">
            <option value="de">Deutsch</option>
            <option value="en">English</option>
          </select>
          <div className="flex gap-3 justify-end">
            <button onClick={() => setSettingsOpen(false)} className="px-3 py-2 rounded border">Abbrechen</button>
            <button onClick={save} className="px-3 py-2 rounded bg-black text-white">Speichern</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: '#ffffff' }}>
      {/* Top bar (thin black 5%) */}
      <header className="w-full" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.05), rgba(0,0,0,0))' }}>
        <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="font-bold text-xl">SkillPlus</div>
            <div className="text-xs opacity-60">Lernen — kurz, praktisch, modern</div>
          </div>
          <div className="flex items-center gap-3">
            {user && <div className="text-sm flex items-center gap-2">{user.avatar} <span>{user.name}</span></div>}
            <button onClick={() => { setView('accounts'); setUser(null); }} className="px-3 py-2 rounded border">Abmelden</button>
          </div>
        </div>
      </header>

      {/* Main view selector */}
      <main>
        {view === 'accounts' && <AccountsView />}
        {view === 'home' && <HomeView />}
        {view === 'topics' && <TopicsView />}
        {view === 'topic' && <TopicView />}
      </main>

      {settingsOpen && <SettingsModal />}

      <footer className="p-6 text-center text-xs opacity-60">© SkillPlus — 30 Tage gratis. Danach 1 € pro Thema. Demo-Produkt.</footer>
    </div>
  );
}
