import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, BookOpen, Brain, Check, ChevronDown, Heart, Lightbulb, LockKeyhole, Mic, Sparkles, X } from 'lucide-react';
import './byot.css';

const live = 'https://byot-journal.com/';

function Section({ label, id, children }: { label: string; id?: string; children: ReactNode }) {
  return <section className="case-section byot-section" id={id}><div className="case-side-label">{label}</div><div>{children}</div></section>;
}

function Shot({ file, alt, caption, tall = false }: { file: string; alt: string; caption: string; tall?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const src = '/byot/' + file;
  return <figure className={'byot-shot' + (tall ? ' byot-shot-portrait' : '')}>
    <button ref={trigger} type="button" className="byot-shot-trigger" onClick={() => dialog.current?.showModal()} aria-label={'Enlarge ' + alt}>
      <img src={src} alt={alt} loading="lazy" />
      <span className="byot-enlarge"><ArrowUpRight size={15} /> Enlarge</span>
    </button>
    <figcaption>{caption}</figcaption>
    <dialog ref={dialog} className={'byot-lightbox' + (tall ? ' tall' : '')} aria-label={alt} onClose={() => trigger.current?.focus()} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="byot-lightbox-bar"><span>{caption}</span><button autoFocus type="button" aria-label="Close enlarged image" onClick={() => dialog.current?.close()}><X size={24} /></button></div>
      <img src={src} alt={alt} />
    </dialog>
  </figure>;
}

function ReflectionPreview({ interactive = false }: { interactive?: boolean }) {
  const [showState, setShowState] = useState(false);
  const [showAlignment, setShowAlignment] = useState(false);
  const [response, setResponse] = useState('');
  const [saved, setSaved] = useState(false);
  return <div className={'byot-reflection' + (interactive ? ' interactive' : '')}>
    <div className="byot-reflection-top"><div className="byot-app-sign"><BookOpen size={20} /> BYOT<span>.</span></div><span><LockKeyhole size={13} /> Example entry</span></div>
    <div className="byot-reflection-body">
      <div className="byot-demo-kicker">BRIEF SUMMARY</div>
      <h3>Finding a gentler pace.</h3>
      <p>You wanted to finish a long list of tasks, but felt discouraged when you couldn't get to everything. Taking one small step helped you move forward.</p>
      <div className="byot-demo-panels">
        {interactive ? <button type="button" className="byot-panel-trigger state" aria-expanded={showState} aria-controls="byot-state-detail" onClick={() => setShowState(v => !v)}>
          <span className="byot-panel-icon"><Brain size={20} /></span><span><strong>Ego state analysis</strong><small>Adapted Child • Adult</small></span><ChevronDown className={showState ? 'rotated' : ''} size={19} />
        </button> : <div className="byot-panel-trigger state"><span className="byot-panel-icon"><Brain size={20}/></span><span><strong>Ego state analysis</strong><small>Adapted Child • Adult</small></span><ChevronDown size={19}/></div>}
        {showState && <div id="byot-state-detail" className="byot-panel-detail"><p>The pressure of meeting every expectation might reflect an Adapted Child response. Choosing one realistic next step could reflect an Adult response. These are possible interpretations, not fixed labels.</p></div>}
        {interactive ? <button type="button" className="byot-panel-trigger alignment" aria-expanded={showAlignment} aria-controls="byot-alignment-detail" onClick={() => setShowAlignment(v => !v)}>
          <span className="byot-panel-icon"><Sparkles size={20} /></span><span><strong>Alignment insight</strong><small>A different way to frame your thought</small></span><ChevronDown className={showAlignment ? 'rotated' : ''} size={19} />
        </button> : <div className="byot-panel-trigger alignment"><span className="byot-panel-icon"><Sparkles size={20}/></span><span><strong>Alignment insight</strong><small>A different way to frame your thought</small></span><ChevronDown size={19}/></div>}
        {showAlignment && <div id="byot-alignment-detail" className="byot-panel-detail alignment-detail"><p>You value getting things done, but the expectation to finish everything adds pressure and makes it harder to start.</p><div className="byot-reframe"><div><span>Your words</span><p>“If I don't finish everything, I've wasted the day.”</p></div><div><span>Possible reframe</span><p>“Progress counts, even when I haven't finished everything.”</p></div></div></div>}
      </div>
      <div className="byot-question"><span>FOLLOW-UP QUESTION</span><p>What would feel like enough for today?</p></div>
      {interactive && <form className="byot-answer" onSubmit={event => { event.preventDefault(); if (response.trim()) setSaved(true); }}>
        <label htmlFor="byot-demo-answer">Optional response</label><textarea id="byot-demo-answer" placeholder="Try a fictional response…" value={response} onChange={event => { setResponse(event.target.value); setSaved(false); }} rows={2} maxLength={250}/>
        <div><button type="submit" disabled={!response.trim()}>Save example response <Check size={15}/></button><span role="status">{saved ? 'Saved for this preview only.' : 'Nothing is sent or stored.'}</span></div>
      </form>}
    </div>
  </div>;
}

const research = [
  { title: 'Recording should feel effortless', observed: 'One participant overlooked the Speak button. During another observed interaction, transcription took about 15 seconds to appear.', action: 'Made voice capture central to the next design direction; clearer listening and processing states still need testing.', status: 'Next iteration' },
  { title: 'The words were too heavy', observed: 'Long, formal AI responses made participants concentrate to understand feedback. Short summaries and follow-up questions resonated.', action: 'Simplified AI instructions, shortened questions and collapsed detailed analysis by default.', status: 'Shipped' },
  { title: 'An entry should not disappear', observed: 'A participant recorded a meaningful reflection, then closed the entry without saving it.', action: 'Added automatic saving for nonempty entries after observing the loss.', status: 'Shipped' },
  { title: 'Sign-in interrupted the first entry', observed: 'A participant had trouble with the sign-in / account creation flow after trying the demo. Google sign-in later preserved another participant’s entry.', action: 'Observed a working alternative; the complete first-session authentication flow warrants further testing.', status: 'Revisit' },
];

export default function ByotCaseStudy() {
  useEffect(() => {
    const original = document.title;
    document.title = 'BYOT Journal — Evelina Lurye';
    return () => { document.title = original; };
  }, []);
  return <main className="case-page byot-case" id="top">
    <div className="case-top"><a href="#work" className="case-back"><ArrowLeft size={17}/> Back to selected work</a><span>02 / SELECTED WORK</span></div>
    <section className="case-hero byot-hero">
      <div className="byot-hero-copy">
        <p className="case-eyebrow">BYOT JOURNAL · INDEPENDENT PRODUCT</p>
        <div className="byot-live-label"><i/> Live product · ongoing evolution</div>
        <h1>Think out loud.<br/><em>See things differently.</em><span className="period">✳</span></h1>
        <p className="case-intro">A voice-first journal that helps people capture thoughts with less friction, reflect on their experiences, and explore different perspectives at their own pace.</p>
        <div className="case-tags"><span>Product strategy</span><span>UX research</span><span>React</span><span>AI-assisted development</span></div>
        <a className="primary-button" href={live} target="_blank" rel="noopener noreferrer">Visit live product <ArrowUpRight size={19}/></a>
      </div>
      <div className="byot-hero-visual">
        <div className="byot-wave-card"><div className="byot-wave-title"><Mic size={17}/> A moment to think</div><div className="byot-wave" aria-hidden="true">{[15,28,42,20,52,67,38,77,55,31,68,90,44,64,32,78,52,38,65,26,43,20,31,12].map((height,i) => <i key={i} style={{height: height + '%'}} />)}</div><p>Speak naturally. Come back when you're ready.</p></div>
        <ReflectionPreview/>
        <div className="byot-hero-caption">Illustrative reflection, using fictional journal content.</div>
      </div>
    </section>

    <Section label="THE OPPORTUNITY / 01">
      <h2>Less effort to capture. <em>More room to reflect.</em></h2>
      <p>I wanted to journal consistently without the friction of typing or writing. The experiment became BYOT Journal: a private space to express thoughts out loud and receive optional, psychology-informed prompts and perspectives.</p>
      <div className="case-role-grid"><div><strong>My role</strong><span>Founder, product designer, UX engineer, AI-assisted implementation and testing</span></div><div><strong>Project type</strong><span>Independently launched web application · formative usability sessions · ongoing product development</span></div></div>
      <div className="byot-feature-preview"><Shot file="dashboard-overview.webp" alt="Actual BYOT dashboard with the recorded 226-day streak, New Entry and Speak buttons, and reflection links" caption="December 2026 · live dashboard: capture, streak and reflection; personal trend keywords redacted."/></div>
      <div className="byot-metrics"><div><strong>2026</strong><span>First exploration and launch</span></div><div><strong>226 days</strong><span>My own recorded journaling streak, December 2026</span></div><div><strong>Live</strong><span>Available to try; organic adoption remains limited</span></div></div>
      <p className="case-caption">The streak reflects my own usage, not aggregate retention or a clinical outcome.</p>
    </Section>

    <Section label="PRODUCT EVOLUTION / 02">
      <h2>Start with the behavior, <em>not the technology.</em></h2>
      <p>My first prototype was a private video diary. The appeal was capturing thoughts in the moment, without an audience. But early exports focused on visible gestures and generic descriptions rather than what I was actually saying. Video added complexity and cost without reliably supporting the intended reflection.</p>
      <div className="byot-evidence-pair byot-pivot-evidence">
        <div><span className="byot-evidence-label">April 2026 · video experiment</span><h3>What the camera saw</h3><Shot file="video-diary-export.webp" alt="Actual V-Diary export with descriptions of facial expressions and hair adjustment rather than a faithful transcription" caption="Original export excerpt: the AI narrated physical gestures instead of capturing the spoken reflection."/><p>Video capture proved to be a distraction from the reason I wanted to journal.</p></div>
        <div><span className="byot-evidence-label">December 2026 · voice-first</span><h3>What the person said</h3><Shot file="voice-complete.webp" alt="A real processed voice entry about testing the app interface, with corrected punctuation and brief summary" caption="Actual BYOT test entry: contextual transcription cleanup and an intelligible summary."/><p>Voice capture made the spoken content the focus, while avoiding stored replayable audio.</p></div>
      </div>
      <h3>Designing the voice interaction</h3>
      <p>A key distinction from typing is that the text appears while the user speaks. Stopping initiates synthesis: the full audio context helps correct similar-sounding words, add punctuation and format the entry. I kept a 2,500-character entry limit to encourage intentional capture.</p>
      <div className="byot-evidence-sequence">
        <article><span className="byot-evidence-label">01 · Listening</span><Shot file="voice-listening.webp" alt="In-progress voice entry with live transcription, listening status and red Stop Listener button" caption="Live words appear while recording; the stop action changes state."/></article>
        <article><span className="byot-evidence-label">02 · Processing</span><Shot file="voice-processing.webp" alt="Unformatted transcript and disabled Synthesizing button while AI processing is underway" caption="Stopping triggers synthesis; the raw transcript is already present."/></article>
        <article><span className="byot-evidence-label">03 · Ready to reflect</span><Shot file="voice-complete.webp" alt="Formatted transcript with contextual punctuation and brief summary" caption="The transcript is cleaned up and the summary reflects the full content."/></article>
      </div>
      <p className="case-caption">These are actual states from my interface test, not a proposed redesign. The redundant synthesis control is one opportunity to revisit.</p>
      <h3>From an entry list to a product dashboard</h3>
      <p>Initially, the journal calendar was the primary destination. I introduced a dashboard to make capture, trends, goals and reflection more discoverable. The challenge now is to make the central journaling experience stand out again.</p>
      <div className="byot-evidence-pair byot-journal-compare"><div><span className="byot-evidence-label">May · journal landing view</span><Shot file="earlier-journal.webp" alt="Early journal calendar with an Add New Entry button and voice icon" caption="Early usability-session view; the participant's entry and account are omitted."/></div><div><span className="byot-evidence-label">December · dashboard entry point</span><Shot file="dashboard-overview.webp" alt="Later dashboard with streak, journal actions and reflection" caption="More meaningful actions and a reflection entry point. Personal keywords redacted."/></div></div>
    </Section>

    <Section label="FORMATIVE RESEARCH / 03">
      <h2>Listening to people, <em>not just collecting feedback.</em></h2>
      <p>In observed usability sessions, I invited participants to try recording, review AI feedback and explore the product. Several already journaled or used conversational AI. Their feedback revealed where reflection felt helpful and where the interface became a barrier.</p>
      <div className="byot-quote"><Heart size={26}/><blockquote>“I think that the words are too heavy.”</blockquote><span>Participant feedback during a formative session</span></div>
      <div className="byot-research">{research.map(item => <article key={item.title}><div><h3>{item.title}</h3><span className={'byot-status ' + (item.status === 'Shipped' ? 'done' : '')}>{item.status === 'Shipped' && <Check size={13}/>} {item.status}</span></div><div><b>Observed</b><p>{item.observed}</p></div><div><b>Design response</b><p>{item.action}</p></div>{item.title === 'Sign-in interrupted the first entry' && <div className="byot-research-evidence"><Shot file="first-signin.webp" alt="Early sign-in dialog over a trial journal with Firebase invalid credential error" caption="Usability recording: sign-in returned an invalid-credential error before the participant could save an entry. Google sign-in was a successful alternative in a later session."/></div>}</article>)}</div>
      <p className="case-caption">Qualitative observations, not a controlled usability study. Screenshots are cropped and private participant content is redacted. The redesigned recording flow still needs another round of independent testing.</p>
    </Section>

    <Section label="REFLECTION EXPERIENCE / 04">
      <h2>Simple by default. <em>Insightful by choice.</em></h2>
      <p>Initially, I displayed the complete AI analysis because I enjoyed reading it. Participants found the volume of text overwhelming. The solution was not to remove depth entirely, but to make it available when people wanted it.</p>
      <div className="byot-reflection-comparison">
        <article><span className="byot-evidence-label">Earlier · May 2026</span><h3>Everything at once</h3><Shot file="early-analysis.webp" alt="Early entry analysis with long Transactional Analysis, Dissonance Found even when no issue existed, and a follow-up question" caption="Actual formative-session screen, with participant text redacted. The Dissonance Found card appears even when there was no significant dissonance." tall/><p>The labels and length made people work harder to understand the feedback.</p></article>
        <article><span className="byot-evidence-label">Later · shipped changes</span><h3>Friendlier, optional insights</h3><Shot file="later-ego-cognitive.webp" alt="Actual expanded ego state and cognitive distortion cards with shorter conversational explanations" caption="Updated feedback · labels and explanations became easier to interpret."/><Shot file="followup-question.webp" alt="Actual simpler follow-up question with optional response field" caption="One focused question and an optional response saved alongside the entry."/><p>These are real expanded views of the later feedback. By default the detailed analysis is collapsed.</p></article>
      </div>
      <h3>Useful feedback without the clinical weight</h3>
      <p>“Transactional Analysis” became more recognizable as ego-state analysis, with a state visible before expanding. I softened the tone of the explanation, renamed “Dissonance Found” to “Alignment Insight,” and hid alignment feedback when there was no meaningful tension to discuss.</p>
      <div className="byot-evidence-stack">
        <Shot file="alignment-insight.webp" alt="Actual Alignment Insight card with original words and a constructive reframe displayed side by side" caption="Shipped example · the rephrasing comparison makes the insight actionable, instead of simply labeling a perceived contradiction."/>
      </div>
      <p>I also learned that an ego-state label can be confusing without context, and that follow-up questions were especially engaging when they felt like a conversation. Currently the response is saved alongside the original entry, rather than analyzed. Linked follow-up entries are a possible next step rather than an existing feature.</p>
      <h3>Try the interaction</h3>
      <ReflectionPreview interactive/>
      <p className="case-caption">Interactive reconstruction using fictional content, representative of shipped feedback patterns. The response is saved only in this local preview state; it is not analyzed or sent. Ego-state interpretations are not clinical diagnoses.</p>
    </Section>

    <Section label="PRODUCT LEARNING / 05">
      <h2>More features aren't always <em>more value.</em></h2>
      <p>Using the product daily changed my understanding of what mattered. I often capture a thought and walk away; when I do reflect, the brief summary and ego-state or alignment insight are my first stops. Revisiting a week or month of entries can help me notice recurring patterns. Charts were interesting initially, but became less essential to my routine.</p>
      <div className="byot-learning-item"><div className="byot-learning-head"><div><h3>Reports need personal history</h3><p>A new account has almost nothing meaningful to analyze. Users had little interest in detailed reports during a first-session test, whereas my own history makes longer reflection valuable. The cumulative cognitive analysis is also lost when leaving the page today.</p></div><span className="byot-status">Refocus</span></div>
        <div className="byot-evidence-pair byot-reports-compare"><div><span className="byot-evidence-label">One entry · early test</span><Shot file="empty-reports.webp" alt="Early Emotional Pulse screen with only one plotted point and a nearly empty pulse profile" caption="A sparse report cannot yet reveal meaningful patterns."/></div><div><span className="byot-evidence-label">History · daily use</span><Shot file="populated-reports.webp" alt="Later Emotional Pulse report showing a 30-day line chart and sentiment bars" caption="My anonymized personal history illustrates how the same report becomes richer over time; not an aggregate user metric."/></div></div>
        <p className="byot-learning-note"><strong>Next:</strong> Keep reports secondary; test saved weekly or monthly summaries that let people rediscover their own experiences without reading every entry.</p>
      </div>
      <div className="byot-learning-item"><div className="byot-learning-head"><div><h3>Goals belong beside the journal, not inside it</h3><p>Participants expressed interest in a goal planner, so I built milestone generation and optional syncing to future calendar entries. During personal use, the habit and task features blurred the distinction between completing a task and reflecting on it. Blank future entries also polluted the insight data until I excluded them.</p></div><span className="byot-status">Simplify</span></div>
        <div className="byot-evidence-pair byot-goals-compare"><div><span className="byot-evidence-label">Milestone planner</span><Shot file="goal-planner.webp" alt="Goal blueprint, weekly cadence, Sync Goal action and completion checklist" caption="Actual feature · users can edit a generated milestone plan, sync it optionally and mark progress."/></div><div><span className="byot-evidence-label">Habit and task tools</span><Shot file="planning-tools.webp" alt="Dashboard tools for Goal Architect, Habit Developer and To-Do List" caption="Actual dashboard · overlapping tools expanded the product beyond reflection."/></div></div>
        <p className="byot-learning-note"><strong>Next:</strong> Retain useful milestones separately, encourage reflection on progress and move detailed habit/task management out of the main journaling experience.</p>
      </div>
      <div className="byot-learning-item"><div className="byot-learning-head"><div><h3>Keep private reflection private</h3><p>I initially added a Share with Community action because I thought useful insights might spark discussions. One participant was curious about exploring community; another explicitly did not want to share journal feedback. The initial community contained disclosed seeded content, not organic engagement. I removed direct insight sharing and will de-emphasize community.</p></div><span className="byot-status">Defer</span></div><Shot file="early-share-response.webp" alt="Early follow-up and response fields with the Share with Community button visible beside the question" caption="Actual formative-session screen · the share action used to sit directly beside the follow-up prompt. The participant’s question and response are redacted."/></div>
      <div className="byot-learning-item"><div className="byot-learning-head"><div><h3>Give people ownership of their entries</h3><p>One participant was excited that the export feature could turn a digital journal into a physical one. Exporting is worth retaining because personal reflection should remain accessible outside the app.</p></div><span className="byot-status done">Keep</span></div><Shot file="export-preview.webp" alt="Usability-session screenshot of the journal export preview with a print icon and Download PDF button" caption="Actual PDF export preview from early testing; journal content redacted."/><p className="byot-learning-note"><strong>Explore later:</strong> Personalized printable formats, without making journaling dependent on paid features.</p></div>
    </Section>

    <Section label="DESIGN ENGINEERING / 06">
      <h2>Trust is part of <em>the interaction.</em></h2>
      <p>When people share something personal, the most important technical requirement is not losing it. The experience needs to remain useful even if AI processing is delayed or unavailable.</p>
      <div className="byot-architecture"><div className="byot-arch-heading"><span>VOICE CAPTURE & REFLECTION</span><span>Current implementation, simplified</span></div><div className="byot-arch-flow"><div><Mic size={23}/><strong>Record</strong><small>Live transcript</small></div><ArrowRight size={20}/><div><AudioLines size={23}/><strong>Stop</strong><small>Audio context for cleanup</small></div><ArrowRight size={20}/><div><Sparkles size={23}/><strong>Reflect</strong><small>Server-side AI synthesis</small></div><ArrowRight size={20}/><div><BookOpen size={23}/><strong>Save</strong><small>Text and insights</small></div></div><div className="byot-arch-note"><LockKeyhole size={19}/><span>Audio is processed for transcription but not stored as a replayable recording in the journal.</span></div></div>
      <div className="byot-service-evidence"><Shot file="processing-error.webp" alt="Observed transcript synthesis failure with an AbortSignal unsupported-function error" caption="Actual usability-session service failure. This illustrates the need for understandable errors and a safe retry path; it is not evidence of the later credential issue."/></div>
      <div className="byot-engineering"><article><h3>Credential security & reliability</h3><p>After service interruptions and unauthorized use of an AI credential, I moved the AI integration to server-side Vertex AI. I observed fewer interruptions afterward, although I have not benchmarked the change.</p></article><article><h3>Preserve the input</h3><p>Autosaving nonempty entries and excluding blank entries from insight calculations were practical improvements. The next step is explicit processing feedback and a retry path that protects the original transcript.</p></article></div>
      <p className="case-caption">Architecture overview based on my implementation experience; not a security audit. The app is intended for personal reflection, not a replacement for therapy.</p>
    </Section>

    <Section label="MARKET EXPLORATION / 07">
      <h2>What makes reflection <em>worth returning to?</em></h2>
      <p>After launching BYOT, I tried Untold and Rosebud. Both offered thoughtful voice journaling and retrospective features. I used Day One and Stoic previously as more traditional journaling references. Rather than compete on the number of features, I wanted to understand which interaction patterns could strengthen BYOT's core experience.</p>
      <div className="byot-market"><article><h3>Untold</h3><span>Voice-first reference</span><p>Post-recording transcription, rich written feedback, audio replay and follow-up prompts. I saw an opportunity to maintain BYOT's live transcription while exploring connected reflections.</p></article><article><h3>Rosebud</h3><span>Voice-first reference</span><p>Clear summaries, mood cues and longer-term reflection. It reinforced the potential of concise, meaningful insights and thoughtful weekly summaries.</p></article><article><h3>BYOT</h3><span>My focus</span><p>Live transcription, optional lenses for reflection, alignment reframes and personal history. Test whether users find those patterns useful over time.</p></article></div>
      <p className="case-caption">Personal, limited hands-on exploration; not a comprehensive feature comparison or a claim of competitive uniqueness.</p>
    </Section>

    <Section label="NEXT ITERATION / 08">
      <h2>Design for a moment, <em>then for a habit.</em></h2>
      <p>The next redesign will narrow the product around a simple loop: express, understand and rediscover. It will shift BYOT from an all-in-one planner toward a private thought companion.</p>
      <div className="byot-roadmap"><article><span>01</span><Mic size={24}/><h3>Express</h3><p>One obvious way to start speaking, with clear recording, processing and recovery states.</p><small>Test: independent first entry completion.</small></article><article><span>02</span><Lightbulb size={24}/><h3>Understand</h3><p>A concise reflection screen, optional depth and simple prompts that can become connected entries.</p><small>Test: comprehension and usefulness.</small></article><article><span>03</span><BookOpen size={24}/><h3>Rediscover</h3><p>Meaningful recent entries and saved periodic summaries; keep reports secondary to reflective content.</p><small>Test: return behavior and perceived value.</small></article></div>
      <div className="byot-outcome"><h3>Where the product stands today</h3><p>BYOT is launched and has been used in formative sessions, but acquiring and retaining independent users remains an open challenge. I'll use the redesign and further usability testing to explore onboarding, returning to past entries, and the value of paid features. No conversion or retention lift is claimed yet.</p></div>
    </Section>
    <section className="case-ending byot-ending"><span>PRIVATE CAPTURE. OPTIONAL DEPTH.</span><h2>Bring your <em>own thoughts.</em></h2><p>Explore the live product while its next chapter takes shape.</p><a className="primary-button" href={live} target="_blank" rel="noopener noreferrer">Visit BYOT Journal <ArrowUpRight size={19}/></a><p><a className="case-back" href="#work"><ArrowLeft size={17}/> Back to selected work</a></p></section>
    <footer className="case-footer byot-footer"><span>© {new Date().getFullYear()} Evelina Lurye</span><span>Designed with curiosity. Built with care. ✳</span></footer>
  </main>;
}
