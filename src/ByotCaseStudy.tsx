import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, BookOpen, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Grid2X2, Heart, LockKeyhole, Mic, Pencil, Plus, Minus, RotateCcw, Search, SlidersHorizontal, Sparkles, Square, X } from 'lucide-react';
import './byot.css';

const live = 'https://byot-journal.com/';
const sample = "I wanted to finish everything on my list today, but I got stuck. I went outside for a short walk and came back with a clearer mind. I decided to focus on one thing instead of trying to do it all.";

function Section({ label, id, children }: { label: string; id?: string; children: ReactNode }) {
  return <section className="case-section byot-section" id={id}><div className="case-side-label">{label}</div><div>{children}</div></section>;
}

function Shot({ file, alt, caption, className = '', eager = false }: { file: string; alt: string; caption: string; className?: string; eager?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const src = '/byot/' + file;
  return <figure className={'byot-shot ' + className}>
    <button ref={trigger} type="button" className="byot-shot-trigger" onClick={() => dialog.current?.showModal()} aria-label={'Enlarge ' + alt}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} />
      <span className="byot-enlarge"><ArrowUpRight size={15} /> Enlarge</span>
    </button>
    <figcaption>{caption}</figcaption>
    <dialog ref={dialog} className="byot-lightbox" aria-label={alt} onClose={() => trigger.current?.focus()} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="byot-lightbox-bar"><span>{caption}</span><button autoFocus type="button" aria-label="Close enlarged image" onClick={() => dialog.current?.close()}><X size={22} /></button></div>
      <img src={src} alt={alt} />
    </dialog>
  </figure>;
}

function Wave({ active = false }: { active?: boolean }) {
  return <span className={'byot-wave' + (active ? ' active' : '')} aria-hidden="true">
    {[14, 25, 38, 27, 17, 31, 13].map((h, i) => <i key={i} style={{ height: h, animationDelay: (i * -.13) + 's' }} />)}
  </span>;
}

function ReflectionRow({ label, preview, children, green = false }: { label: string; preview: string; children: ReactNode; green?: boolean }) {
  const [open, setOpen] = useState(false);
  return <div className={'byot-reflect-row' + (green ? ' green' : '')}>
    <button type="button" aria-expanded={open} onClick={() => setOpen(v => !v)}>
      <span><strong>{label}</strong><small>{preview}</small></span>{open ? <Minus size={19}/> : <Plus size={19}/>}
    </button>
    {open && <div className="byot-reflect-detail">{children}</div>}
  </div>;
}

function ReflectionPreview({ onRespond }: { onRespond?: () => void } = {}) {
  return <div className="byot-reflect-panel">
    <div className="byot-summary"><span className="byot-sentiment positive">☺ Positive</span><b>Summary</b><p>You felt pressure to finish everything, but a short walk helped you return with a clearer mind and choose one manageable next step.</p></div>
    <ReflectionRow label="Original text" preview="I wanted to finish everything on my list today…"><p>{sample}</p></ReflectionRow>
    <ReflectionRow label="Ego state" preview="Adult"><p>Choosing a realistic next step rather than demanding that everything be done could reflect an Adult response. This is one possible interpretation, not a fixed label.</p></ReflectionRow>
    <ReflectionRow label="Cognitive patterns" preview="All-or-nothing thinking"><p>Measuring the day by whether every task is finished may make smaller achievements feel less meaningful than they are.</p></ReflectionRow>
    <ReflectionRow label="Alignment insight" preview="Perspective" green><p>Getting things done matters to you, but expecting everything at once can make it harder to start.</p><div className="byot-reframe"><div><b>Your thought</b><p>I wanted to finish everything on my list today.</p></div><div><b>Possible reframe</b><p>One manageable step is still progress.</p></div></div></ReflectionRow>
    <div className="byot-question"><b>Follow-up question</b><p>What would feel like enough for today?</p>{onRespond && <button type="button" className="byot-respond" onClick={onRespond}>Respond to this question <ChevronRight size={16}/></button>}</div>
    <div className="byot-topics">{['Expectations', 'Rest', 'Perspective'].map(t => <span key={t}>{t}</span>)}</div>
  </div>;
}

function EntryFlow() {
  const [phase, setPhase] = useState<'ready' | 'listening' | 'processing' | 'reflection' | 'followup'>('ready');
  const [length, setLength] = useState(0);
  const reset = () => { setLength(0); setPhase('ready'); };
  useEffect(() => {
    if (phase === 'listening') {
      const handle = window.setInterval(() => setLength(n => Math.min(sample.length, n + 6)), 90);
      return () => window.clearInterval(handle);
    }
    if (phase === 'processing') {
      const handle = window.setTimeout(() => setPhase('reflection'), 1350);
      return () => window.clearTimeout(handle);
    }
  }, [phase]);
  const step = phase === 'ready' || phase === 'listening' ? 0 : phase === 'processing' ? 1 : 2;
  return <div className="byot-flow">
    <div className="byot-flow-toolbar"><span>Interactive walkthrough</span><button type="button" onClick={reset}><RotateCcw size={15}/> Restart</button></div>
    <ol className="byot-flow-steps">{['Capture', 'Process', 'Reflect'].map((s,i) => <li key={s} className={i === step ? 'current' : i < step ? 'complete' : ''} aria-current={i === step ? 'step' : undefined}><span>{i < step ? <Check size={13}/> : i + 1}</span>{s}</li>)}</ol>
    <div className="byot-flow-stage">
      <div className="byot-app-modal">
        <header><h3>{phase === 'reflection' ? 'Your reflection' : phase === 'followup' ? 'Start a new entry' : 'Start an entry'}</h3><p>{phase === 'reflection' ? 'Review your reflection and explore the details at your own pace.' : phase === 'followup' ? 'Continue reflecting in a separate journal entry.' : 'Speak naturally or type a few thoughts.'}</p></header>
        {phase === 'reflection' ? <><div className="byot-app-body"><ReflectionPreview onRespond={() => setPhase('followup')}/></div><div className="byot-app-footer"><span className="byot-saved"><Check size={16}/> Saved state · simulated</span><button type="button" onClick={reset}>Try again <RotateCcw size={16}/></button></div></> : phase === 'followup' ? <><div className="byot-app-body"><div className="byot-question"><b>Prompt for your next entry</b><p>What would feel like enough for today?</p></div><p className="byot-demo-note">In BYOT, the response starts another journal entry rather than using up space in the original. This walkthrough does not capture input.</p></div><div className="byot-app-footer"><span>Original entry remains saved.</span><button type="button" onClick={() => setPhase('reflection')}>Back to reflection</button></div></> : phase === 'processing' ?
          <div className="byot-processing" role="status"><Wave active/><strong>Organizing your journal entry…</strong><p>Formatting your thoughts and preparing a reflection.</p></div> :
          <><div className="byot-app-body"><div className="byot-input-heading"><b>Your thoughts</b><span>{length} / 2500</span></div><div className="byot-transcript"><p>{phase === 'ready' ? <span className="byot-placeholder">A short fictional entry will appear here as you try the recording flow.</span> : sample.slice(0,length)}{phase === 'listening' && length < sample.length && <span className="byot-caret" aria-hidden="true"/>}</p><div className="byot-transcript-controls"><Wave active={phase === 'listening'}/><span>{phase === 'listening' ? 'Listening… finish when you’re ready.' : 'Sample recording'}</span>{phase === 'ready' ? <button type="button" onClick={() => { setLength(0); setPhase('listening'); }}><Mic size={16}/> Try speaking</button> : <button className="stop" type="button" onClick={() => { setLength(sample.length); setPhase('processing'); }}><Square size={13} fill="currentColor"/> I'm done</button>}</div></div></div><div className="byot-app-footer"><span>Text, not stored audio.</span>{phase === 'ready' && <span>Process entry is unavailable until there is input.</span>}</div></>}
      </div>
    </div>
    <p className="byot-demo-note">Simulated with fictional content. No microphone access, AI requests or personal data storage. The live app handles the real capture and reflection.</p>
  </div>;
}

const journalExamples = [
  { title: 'A little progress', day: 'December 25, 2026', time: '11:44 AM', mood: 'Positive', text: 'You made time to work on a creative project and felt proud of taking a small step forward.', tags: ['creative energy', 'small wins'] },
  { title: 'An afternoon walk', day: 'December 25, 2026', time: '10:53 AM', mood: 'Neutral', text: 'You stepped away from your plans for a short walk and returned with a clearer mind.', tags: ['rest', 'perspective'] },
  { title: 'Finding a gentler pace', day: 'December 25, 2026', time: '10:16 AM', mood: 'Neutral', text: 'You noticed the pressure of a full to-do list and chose to focus on one manageable task.', tags: ['expectations', 'focus'] },
  { title: 'Making space', day: 'December 24, 2026', time: '4:22 PM', mood: 'Positive', text: 'You set aside some time for yourself and enjoyed a peaceful break.', tags: ['rest', 'boundaries'] },
];

function JournalPreview() {
  const [mode, setMode] = useState<'calendar' | 'all'>('calendar');
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState(false);
  const [direction, setDirection] = useState('newest');
  const [period, setPeriod] = useState<'day' | 'week' | 'month'>('day');
  const query = search.toLowerCase().trim();
  const entries = journalExamples.filter(e => mode === 'calendar' ? (period === 'day' ? e.day === 'December 25, 2026' : true) : [e.title,e.text,e.day,...e.tags].some(t => t.toLowerCase().includes(query)));
  if (mode === 'all' && direction === 'oldest') entries.reverse();
  return <div className="byot-journal-preview">
    <div className="byot-flow-toolbar"><span>Journal preview · fictional entries</span><div className="byot-journal-switch" role="group" aria-label="Journal view">
      <button type="button" aria-pressed={mode === 'calendar'} onClick={() => setMode('calendar')}><CalendarDays size={16}/> Calendar</button>
      <button type="button" aria-pressed={mode === 'all'} onClick={() => setMode('all')}><Grid2X2 size={16}/> All entries</button>
    </div></div>
    <div className="byot-journal-view">
      <div className="byot-journal-nav"><b>byot.</b><span>Home &nbsp; <strong>Journal</strong> &nbsp; Reports &nbsp; Export &nbsp; Archive</span></div>
      <div className="byot-journal-content">
        <h3>Your journal</h3><p className="byot-journal-sub">Remember what you were thinking.</p>
        {mode === 'calendar' ? <><div className="byot-journal-controls"><div className="byot-journal-switch" role="group" aria-label="Calendar period">{(['day','week','month'] as const).map(p => <button type="button" key={p} aria-pressed={period === p} onClick={() => setPeriod(p)}>{p[0].toUpperCase()+p.slice(1)}</button>)}</div></div><div className="byot-journal-date">{period === 'day' ? 'Friday, December 25, 2026' : period === 'week' ? 'December 21–27, 2026' : 'December 2026'}</div></> :
        <div className="byot-journal-search"><div><label><Search size={17}/><input aria-label="Search fictional journal entries" placeholder="Search entries, topics, or words…" value={search} onChange={e => setSearch(e.target.value)}/></label><button type="button" aria-expanded={filters} onClick={() => setFilters(v=>!v)}><SlidersHorizontal size={16}/> Filters <ChevronDown size={14}/></button></div>{filters && <label className="byot-sort">Sort by <select value={direction} onChange={e=>setDirection(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>}</div>}
        <div className="byot-journal-count" role="status">{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</div>
        <div className="byot-journal-entries">{entries.map(e => <article key={e.title}><div className="byot-tile-head"><span className={'byot-sentiment '+e.mood.toLowerCase()}>☺ {e.mood}</span><Pencil size={16} aria-hidden="true"/></div><b>{e.title}</b><small>{e.day}</small><p>{e.text}</p><div className="byot-topics">{e.tags.map(t=><span key={t}>{t}</span>)}</div><div className="byot-tile-footer"><span><Clock size={12}/>{e.time}</span><ChevronRight size={14} aria-hidden="true"/></div></article>)}</div>
        {entries.length === 0 && <p>No sample entries match this search.</p>}
      </div>
    </div>
    <p className="byot-demo-note">Reconstruction of the December release using fictional content. Try the Calendar and All entries modes, or search by topic.</p>
  </div>;
}

const findings = [
  { title: 'Make recording unmistakable', observed: 'One participant overlooked Speak; in another observed interaction, transcription took about 15 seconds to appear.', response: 'A single entry surface for speaking or writing, visible listening feedback and automatic processing when recording ends.' },
  { title: 'Reduce the cognitive load', observed: 'Long, formal feedback was difficult to absorb. Short summaries and focused questions resonated.', response: 'Lead with a concise summary, reveal the detailed insights on demand, and omit patterns when none are identified.' },
  { title: 'Protect a meaningful entry', observed: 'A participant closed an entry without saving it; another encountered friction signing in after trying the demo.', response: 'Save completed entries automatically for signed-in users; let visitors experience reflection before asking them to create an account.' },
];

function EarlierEvidence({ title, children }: { title: string; children: ReactNode }) {
  return <details className="byot-evidence-details"><summary>{title}<ChevronDown size={18}/></summary><div>{children}</div></details>;
}

export default function ByotCaseStudy() {
  useEffect(() => {
    const original = document.title;
    document.title = 'BYOT Journal — Evelina Lurye';
    return () => { document.title = original; };
  }, []);
  return <main className="case-page byot-case" id="top">
    <div className="case-top"><a href="/#work" className="case-back"><ArrowLeft size={17}/> Back to selected work</a><span>BYOT JOURNAL</span></div>
    <section className="case-hero byot-hero">
      <div className="byot-hero-heading">
        <div>
          <p className="case-eyebrow">Independent product · Design & engineering</p>
          <h1>Think out loud.<br/><em>See things differently.</em><span className="period">✳</span></h1>
        </div>
        <div className="byot-hero-copy">
          <div className="byot-live-label"><i/> Redesigned and launched · December 2026</div>
          <p className="case-intro">A voice-first journal that turns spoken thoughts into readable entries and optional, psychology-informed reflections. Built to make journaling feel less like work.</p>
          <a className="primary-button" href={live} target="_blank" rel="noopener noreferrer">Visit live product <ArrowUpRight size={19}/></a>
        </div>
      </div>
      <div className="byot-hero-visual"><Shot file="redesigned-homepage.jpg" alt="Redesigned BYOT homepage with a serif headline, Start an entry button and an illustration of tangled thoughts becoming organized journal entries" caption="The redesigned homepage · a clear invitation to experience journaling without creating an account first." eager/></div>
      <div className="byot-project-meta"><div><b>My role</b><span>Founder, product designer & UX engineer</span></div><div><b>Scope</b><span>Research, interaction design, full product development</span></div><div><b>Technology</b><span>React, Firebase, Vertex AI</span></div><div><b>Timeline</b><span>2026 · ongoing iteration</span></div></div>
    </section>

    <Section label="The challenge" id="challenge">
      <h2>The functionality was there. <em>The value wasn't clear.</em></h2>
      <p>I started BYOT because I wanted a way to journal without the friction of writing. A video diary experiment evolved into a voice-first journal, and the product gradually expanded into goals, habits, reports and other planning tools. While the features were useful, the core reason to use BYOT was becoming difficult to communicate.</p>
      <p>My daily use and formative testing pointed me back to the simplest experience: express a thought, understand it, and rediscover it later. The December redesign centered the product around that loop.</p>
      <div className="byot-comparison">
        <article><span className="byot-evidence-label">Before · November 2026</span><h3>A feature-first introduction</h3><Shot file="early-landing.png" alt="The original BYOT homepage describing an all-in-one AI life planner with six different feature sections" caption="The original homepage led with a broad life-planning proposition." className="byot-old-landing"/><p>Journaling competed with goal planning, habits and reports for attention.</p></article>
        <article><span className="byot-evidence-label">After · December 2026</span><h3>A clear reason to try it</h3><Shot file="redesigned-homepage.jpg" alt="The redesigned BYOT homepage emphasizing voice journaling and an immediate entry action" caption="A single promise, a visual explanation and an entry action."/><p>The new homepage lets people reach their first reflection without an account.</p></article>
      </div>
      <div className="byot-principles"><div><Mic size={23}/><b>Express</b><span>Speak or write naturally.</span></div><div><Sparkles size={23}/><b>Understand</b><span>Read a reflection, explore optional depth.</span></div><div><BookOpen size={23}/><b>Rediscover</b><span>Return to your own words over time.</span></div></div>
    </Section>

    <Section label="Formative research" id="research">
      <h2>Listen to people, <em>not just their feedback.</em></h2>
      <p>I invited participants to try recording, review feedback and explore the journal. Their behavior revealed where the interface added friction, and where a thoughtful reflection made the product feel meaningful.</p>
      <div className="byot-quote"><Heart size={23}/><blockquote>“I think that the words are too heavy.”</blockquote><span>Participant feedback during a formative usability session</span></div>
      <div className="byot-research">{findings.map(item => <article key={item.title}><h3>{item.title}</h3><div><b>Observed</b><p>{item.observed}</p></div><div><b>Design response</b><p>{item.response}</p></div></article>)}</div>
      <p className="case-caption">Qualitative observations from formative sessions, not a controlled study. The redesigned flow still needs independent usability validation.</p>
    </Section>

    <Section label="The capture experience" id="capture">
      <h2>One entry flow. <em>Fewer decisions.</em></h2>
      <p>In the signed-in journal, speaking and writing share the same New entry dialog. The date and time are visible, spoken words appear as a live transcript, and the interface makes the next action clear. When the person finishes speaking, BYOT automatically begins processing and saves the complete entry.</p>
      <div className="byot-comparison byot-capture-comparison">
        <article><span className="byot-evidence-label">Before · earlier interface</span><Shot file="voice-listening.webp" alt="Earlier live voice recording interface with a separate stop control" caption="The original recorder and its prominent technical controls."/></article>
        <article><span className="byot-evidence-label">After · signed-in journal</span><Shot file="signed-in-listening.webp" alt="New entry dialog in the redesigned journal, showing date and time, live transcription, listening feedback and a single I'm Done button" caption="A shared writing and recording surface, with live feedback and one clear action to finish speaking."/></article>
      </div>
      <div className="byot-flow-note"><AudioLines size={26}/><div><b>Recording → processing → reflection</b><p>While listening, the only recording action is I'm Done. Finishing triggers contextual transcription cleanup and feedback. The completed signed-in entry is saved automatically.</p></div></div>
      <Shot file="signed-in-processing.webp" alt="New entry dialog in the signed-in journal, showing Processing your journal entry and confirmation that the entry will be saved when processing is complete" caption="The automatic processing state communicates what is happening and when the entry will be saved."/>
      <h3>Experience the interaction</h3>
      <EntryFlow/>
    </Section>

    <Section label="Reflection design" id="reflection">
      <h2>Simple by default. <em>Insightful by choice.</em></h2>
      <p>The first reflection exposed every analysis at once. The redesign preserves the depth, but puts a short summary at the top and lets readers decide how much more they want to explore.</p>
      <div className="byot-comparison byot-reflection-comparison">
        <article><span className="byot-evidence-label">Before · formative testing</span><h3>Everything at once</h3><Shot file="early-analysis.webp" alt="Original journal feedback with dense Transactional Analysis and Dissonance Found sections; participant text is redacted" caption="Technical terminology and long explanations made it harder to find the most useful insight."/><p>Detailed feedback appeared whether or not there was much to discuss.</p></article>
        <article><span className="byot-evidence-label">After · interactive reconstruction</span><h3>Progressive disclosure</h3><ReflectionPreview/><p>Read the summary first, then expand original text, ego state, cognitive patterns and alignment as needed.</p></article>
      </div>
      <p>Sections with no meaningful pattern are omitted rather than filled with empty analysis. A focused follow-up question can open a separate prompted entry, keeping the original reflection intact and giving the response its own space. Psychological models are used as lenses for exploration, not as diagnoses.</p>
    </Section>

    <Section label="Returning to the journal" id="journal">
      <h2>Design for today. <em>Make the past findable.</em></h2>
      <p>The calendar and tiles originally offered different tools without communicating their purpose clearly. I retained the distinction but gave each mode a different job. Today’s entries are the default, with day, week and month navigation; All entries is the secondary, searchable archive of journal history.</p>
      <div className="byot-journal-modes">
        <article><CalendarDays size={27}/><h3>Calendar</h3><p>Start with entries from the selected day. Navigate through days, then explore the week and month as you scroll.</p></article>
        <article><Search size={27}/><h3>All entries</h3><p>Search across journal content, filter by date, sort by creation or update time, and select entries to archive or delete.</p></article>
      </div>
      <JournalPreview/><p>The entire entry tile is clickable in the live app. Opening it brings back the same reflection experience, with edit and delete actions available when needed. The search panel keeps date and sorting controls behind Filters, rather than crowding the everyday view.</p>
      <EarlierEvidence title="Earlier journal and dashboard"><div className="byot-comparison"><Shot file="earlier-journal.webp" alt="Early journal calendar with add-entry actions" caption="The early calendar view."/><Shot file="dashboard-overview.webp" alt="Earlier dashboard combining capture, streaks and reflections; personal keywords redacted" caption="The feature-heavy dashboard that preceded the redesign."/></div></EarlierEvidence>
    </Section>

    <Section label="Design engineering" id="engineering">
      <h2>Trust is part of <em>the interaction.</em></h2>
      <p>A meaningful thought should not be lost just because processing takes longer than expected. I treat recording, processing, reviewing and saving as distinct states, with clear feedback and appropriate controls.</p>
      <div className="byot-architecture"><div className="byot-arch-heading">Voice capture & reflection <span>Simplified implementation</span></div><div className="byot-arch-flow"><div><Mic size={24}/><b>Capture</b><small>Live transcript</small></div><ArrowRight size={18}/><div><AudioLines size={24}/><b>Finish</b><small>Contextual cleanup</small></div><ArrowRight size={18}/><div><Sparkles size={24}/><b>Reflect</b><small>Server-side AI</small></div><ArrowRight size={18}/><div><BookOpen size={24}/><b>Save</b><small>Text and insights</small></div></div><div className="byot-arch-note"><LockKeyhole size={18}/>The journal stores text and insights, not a replayable audio recording.</div></div>
      <div className="byot-engineering">
        <article><h3>Reliability & credentials</h3><p>After service interruptions and unauthorized use of an AI credential, I moved the integration to server-side Vertex AI. I observed fewer interruptions afterward, although I have not benchmarked the change.</p></article>
        <article><h3>Protect the input</h3><p>Automatic saving for completed signed-in entries and excluding blank entries from insight calculations were practical reliability improvements. Error recovery remains important to validate.</p></article>
        <article><h3>Privacy-conscious measurement</h3><p>I updated analytics to measure navigation and product actions using safe route metadata, without sending journal text. This helps separate interest in the product from meaningful use.</p></article>
        <article><h3>Continuous delivery</h3><p>I iterated on the redesigned experience in a preview environment, regression-tested the main journeys and deployed it to the live product in December.</p></article>
      </div>
      <p className="case-caption">Implementation overview, not a security or privacy audit.</p>
    </Section>

    <Section label="What I learned" id="learning">
      <h2>A smaller promise can create <em>a more focused product.</em></h2>
      <p>My own daily use was an important source of design feedback. I tended to capture thoughts and move on, then return to summaries and alignment insights later. Detailed reporting was less essential to my routine. The experience needed to help people find their own words, not simply accumulate features.</p>
      <div className="byot-outcome"><div><strong>226 days</strong><span>My recorded journaling streak, December 2026</span></div><p>A personal usage milestone, not a measure of aggregate retention or an outcome for other users.</p></div>
      <h3>Earlier experiments and decisions</h3>
      <EarlierEvidence title="From video diary to voice-first capture"><p>Video added cost and complexity, and early exports described visible gestures instead of the spoken reflection. I pivoted toward live transcription and contextual formatting.</p><div className="byot-comparison"><Shot file="video-diary-export.webp" alt="Early video diary export describing visual gestures" caption="April 2026 video experiment."/><Shot file="voice-complete.webp" alt="Processed BYOT test entry with contextual formatting" caption="Earlier voice-first test entry."/></div></EarlierEvidence>
      <EarlierEvidence title="Reports, goals and community"><p>Reports need enough personal history to be meaningful. Goal planning and habit tools expanded the scope, but blurred the difference between task completion and reflection. Community was exploratory, with disclosed seeded content; direct insight sharing was removed to protect the private nature of journaling.</p><div className="byot-comparison"><Shot file="populated-reports.webp" alt="Anonymized populated personal report chart" caption="Reports become richer with personal history."/><Shot file="goal-planner.webp" alt="Earlier goal planner and milestone tools" caption="Exploration of planning tools outside the core loop."/></div></EarlierEvidence>
      <EarlierEvidence title="Onboarding, resilience and ownership"><p>Sign-in interrupted one trial entry. A later Google sign-in preserved another participant's entry. A synthesis error exposed the need for recovery states. Export was valuable to a participant who wanted a physical journal; it remains available.</p><div className="byot-comparison"><Shot file="first-signin.webp" alt="Early sign-in error from formative testing" caption="Historical onboarding issue."/><Shot file="export-preview.webp" alt="Earlier PDF export preview, journal content redacted" caption="Keeping journal entries accessible outside the app."/></div></EarlierEvidence>
    </Section>

    <Section label="Outcome & next steps" id="next">
      <h2>Launched. <em>Still learning.</em></h2>
      <p>The redesigned BYOT is live. The next challenge is to understand whether first-time visitors complete an entry, find the reflection useful and return to journal over time. I am recruiting users for another round of evaluation and exploring native mobile distribution.</p>
      <div className="byot-next"><article><b>First entry</b><p>Measure whether visitors reach and complete their first reflection.</p></article><article><b>Reflection usefulness</b><p>Evaluate the clarity of optional insights and follow-up questions.</p></article><article><b>Returning behavior</b><p>Observe whether people build a habit of capturing and revisiting entries.</p></article></div>
      <p className="case-caption">Independent adoption is still early. No conversion or retention improvement has been established yet.</p>
    </Section>
    <section className="case-ending byot-ending"><h2>Bring your <em>own thoughts.</em></h2><p>Try the redesigned experience for yourself.</p><a className="primary-button" href={live} target="_blank" rel="noopener noreferrer">Visit BYOT Journal <ArrowUpRight size={19}/></a><p><a className="case-back" href="/#work"><ArrowLeft size={17}/> Back to selected work</a></p></section>
    <footer className="case-footer byot-footer"><span>© {new Date().getFullYear()} Evelina Lurye</span><span>Designed with curiosity. Built with care. ✳</span></footer>
  </main>;
}
