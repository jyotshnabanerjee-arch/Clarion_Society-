import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Scale, Menu, X, BookOpen,
  Compass, Network, FileText, Gavel, Lightbulb, Search, ShieldCheck,
  ChevronRight, Sparkles, Globe2, Layers3, MessageSquareText
} from 'lucide-react'

const navItems = [
  ['Discover', 'discover'], ['Journal', 'journal'], ['Juris Guide', 'guide'],
  ['Practice Lab', 'practice'], ['Case Files', 'cases'], ['Community', 'community'], ['About', 'about']
]

const offerings = [
  { icon: BookOpen, number: '01', title: 'The Clarion Journal', tag: 'RESEARCH & PERSPECTIVE', desc: 'A home for student-led research, case explainers, legal commentary and accessible public-interest writing.', link: 'journal', action: 'Explore the journal' },
  { icon: Compass, number: '02', title: 'The Juris Guide', tag: 'LEARN WITH DIRECTION', desc: 'Build a foundation in legal concepts, institutions, rights and research through clear, structured learning paths.', link: 'guide', action: 'Find your starting point' },
  { icon: Gavel, number: '03', title: 'The Practice Lab', tag: 'PUT IDEAS TO WORK', desc: 'Explore argument-building, issue spotting, moot court exercises and interactive legal reasoning challenges.', link: 'practice', action: 'Enter the lab' },
  { icon: FileText, number: '04', title: 'Case Files', tag: 'CASES & CONTEXT', desc: 'Unpack legal questions through facts, issues, reasoning and outcomes. Learn to read beyond the headline.', link: 'cases', action: 'Browse case files' },
  { icon: Network, number: '05', title: 'Community', tag: 'THINK TOGETHER', desc: 'Connect ideas, exchange perspectives and take part in student-led legal literacy and civic initiatives.', link: 'community', action: 'Meet the community' },
  { icon: Globe2, number: '06', title: 'Know Your Rights', tag: 'LAW IN EVERYDAY LIFE', desc: 'Explore accessible explanations of rights, responsibilities and the institutions that shape daily life.', link: 'discover', action: 'Explore legal awareness' }
]

const principles = [
  { icon: Search, title: 'Curiosity before certainty', text: 'Ask better questions. Look for context. Follow the evidence.' },
  { icon: ShieldCheck, title: 'Integrity in every argument', text: 'Approach research with care, fairness and intellectual honesty.' },
  { icon: Lightbulb, title: 'Clarity creates access', text: 'Make complex ideas understandable without making them simplistic.' }
]

function Brand({ onClick }) {
  return <button className="brand" onClick={onClick} aria-label="Clarion home"><span className="brand-symbol"><Scale size={21} strokeWidth={1.7}/></span><span className="brand-word">CLARION<small>LEGAL SOCIETY</small></span></button>
}

function Header({ page, go }) {
  const [open, setOpen] = useState(false)
  const navigate = (id) => { go(id); setOpen(false) }
  return <header className="site-header">
    <div className="header-inner">
      <Brand onClick={() => navigate('home')} />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map(([label,id]) => <button key={id} className={page===id?'nav-link active':'nav-link'} onClick={()=>navigate(id)}>{label}</button>)}
      </nav>
      <button className="header-cta" onClick={()=>navigate('discover')}>Explore Clarion <ArrowUpRight size={15}/></button>
      <button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button>
    </div>
    {open && <nav className="mobile-nav">{navItems.map(([label,id])=><button key={id} onClick={()=>navigate(id)}>{label}<ChevronRight size={16}/></button>)}<button onClick={()=>navigate('discover')}>Explore Clarion <ArrowUpRight size={15}/></button></nav>}
  </header>
}

function Home({ go }) {
  return <>
    <section className="hero">
      <div className="hero-grid" aria-hidden="true"/>
      <div className="hero-orb orb-a" aria-hidden="true"/><div className="hero-orb orb-b" aria-hidden="true"/>
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> A YOUTH-LED LEGAL RESEARCH & AWARENESS ORGANISATION</div>
          <h1>Law is more than<br/><em>a subject.</em><br/>It is a way to see<br/>the world.</h1>
          <p className="hero-lede">A space for curious minds to explore law, sharpen their reasoning and understand the systems shaping society.</p>
          <div className="hero-actions"><button className="button-primary" onClick={()=>go('discover')}>Start exploring <ArrowUpRight size={17}/></button><button className="button-quiet" onClick={()=>go('about')}>Discover our purpose <ArrowRight size={16}/></button></div>
          <div className="hero-footnote"><span>01 / 07</span><i/><span>CLARITY IN THOUGHT. INTEGRITY IN JUSTICE.</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract network representing legal research and reasoning">
          <div className="art-grid"/>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="art-core"><Scale size={43} strokeWidth={1.15}/><b>CLARION</b><small>LEGAL SOCIETY</small></div>
          <div className="art-node node-one"><span>01 / RESEARCH</span><b>Evidence first</b><small>Explore the facts</small></div>
          <div className="art-node node-two"><span>02 / REASON</span><b>Think critically</b><small>Question the argument</small></div>
          <div className="art-node node-three"><span>03 / ACT</span><b>Learn together</b><small>Make ideas matter</small></div>
          <div className="art-caption"><span className="status-dot"/> IDEAS IN MOTION <small>STUDENT-LED</small></div>
        </div>
      </div>
      <button className="scroll-cue" onClick={()=>document.getElementById('discover')?.scrollIntoView({behavior:'smooth'})}><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></button>
    </section>
    <section className="signal-row"><div className="signal"><span>01</span><BookOpen/><div><b>Research</b><small>Read with context</small></div></div><div className="signal"><span>02</span><Scale/><div><b>Reasoning</b><small>Build better arguments</small></div></div><div className="signal"><span>03</span><Network/><div><b>Community</b><small>Grow ideas together</small></div></div><button onClick={()=>go('practice')}>Explore the platform <ArrowUpRight size={16}/></button></section>
    <section className="section offerings-section" id="discover">
      <div className="section-heading"><div><div className="eyebrow dark"><span className="section-index">01</span> THE CLARION ECOSYSTEM</div><h2>One idea.<br/><em>Many ways</em> to explore.</h2></div><p>Move between research, learning and practice. Follow a question wherever it leads.</p></div>
      <div className="offer-grid">{offerings.map((item)=><OfferingCard key={item.number} item={item} go={go}/>)}</div>
    </section>
    <section className="manifesto"><div className="manifesto-mark"><Scale size={30}/><span>CLARION / PRINCIPLES</span></div><div className="manifesto-content"><div className="eyebrow"><span className="status-dot"/> WHAT GUIDES US</div><h2>Clarity in thought.<br/><em>Integrity in justice.</em></h2><p className="manifesto-lede">We believe legal understanding should be thoughtful, accessible and open to everyone willing to ask questions.</p><div className="principle-grid">{principles.map(({icon:Icon,title,text},i)=><div className="principle" key={title}><span>0{i+1}</span><Icon/><b>{title}</b><p>{text}</p></div>)}</div></div></section>
    <section className="closing-cta"><div><div className="eyebrow dark"><span className="section-index">02</span> YOUR NEXT QUESTION STARTS HERE</div><h2>Curiosity is a<br/><em>good place to begin.</em></h2></div><button className="button-primary" onClick={()=>go('guide')}>Find your path <ArrowUpRight size={17}/></button></section>
  </>
}

function OfferingCard({item,go}) {
  const Icon=item.icon
  return <button className="offer-card" onClick={()=>go(item.link)}><div className="offer-top"><span>{item.number}</span><Icon size={22}/><ArrowUpRight className="offer-arrow" size={18}/></div><div className="offer-tag">{item.tag}</div><h3>{item.title}</h3><p>{item.desc}</p><div className="offer-link">{item.action}<ArrowRight size={15}/></div></button>
}

const pageContent = {
  discover:{num:'01',kicker:'EXPLORE THE IDEAS',title:'Start with a question.',emphasis:'Follow it further.',intro:'Clarion brings legal research, learning and practical reasoning into one connected space.',blocks:[['Legal awareness','Understand rights, responsibilities and the institutions around us.'],['Research and writing','Explore how to investigate a question, evaluate sources and communicate an argument.'],['Critical thinking','Look at the facts, identify assumptions and consider more than one perspective.']]},
  journal:{num:'02',kicker:'THE CLARION JOURNAL',title:'Research with purpose.',emphasis:'Write with clarity.',intro:'A student-led publication space for research, case explainers, commentary and accessible legal awareness.',blocks:[['Research articles','Long-form explorations of legal questions and public issues.'],['Case explainers','Understand the facts, legal questions, reasoning and wider significance of cases.'],['Perspectives','Thoughtful student commentary grounded in evidence and context.']]},
  guide:{num:'03',kicker:'THE JURIS GUIDE',title:'Build your foundation.',emphasis:'One concept at a time.',intro:'A structured starting point for learners exploring law, legal institutions and the craft of legal research.',blocks:[['Foundations of law','Explore legal systems, sources of law and core concepts.'],['Rights and institutions','Understand how institutions work and how rights are protected.'],['Research skills','Learn to read judgments, assess sources and develop clear arguments.']]},
  practice:{num:'04',kicker:'THE PRACTICE LAB',title:'Move from knowing.',emphasis:'To reasoning.',intro:'A place to test ideas, practise structured thinking and learn by working through legal-style problems.',blocks:[['Spot the Trap','Practise identifying ambiguity, risk and important details in everyday agreements.'],['Objection','Explore the structure of a persuasive argument and respond to a counterpoint.'],['Moot court','Develop research, written submissions and oral advocacy skills.']]},
  cases:{num:'05',kicker:'CASE FILES',title:'Look beyond the headline.',emphasis:'Understand the reasoning.',intro:'Explore legal questions through context, facts, issues and judicial reasoning. Each case is an opportunity to ask better questions.',blocks:[['The context','Understand the events and background that brought a dispute forward.'],['The legal questions','Identify the issues the court needed to consider.'],['The reasoning','Examine how principles and arguments shaped the outcome.']]},
  community:{num:'06',kicker:'THE CLARION COMMUNITY',title:'Better questions.',emphasis:'Stronger together.',intro:'A student-centred space for exchanging ideas, learning collaboratively and building legal awareness projects.',blocks:[['Discussions','Share perspectives and engage thoughtfully with different arguments.'],['Community projects','Collaborate on accessible legal literacy and civic awareness initiatives.'],['Student contributions','Bring research, questions and ideas into the wider Clarion conversation.']]},
  about:{num:'07',kicker:'ABOUT CLARION',title:'A space to think.',emphasis:'A reason to act.',intro:'Clarion Legal Society is a youth-led legal research and awareness organisation built around curiosity, clarity and integrity.',blocks:[['Our purpose','Make legal understanding more approachable and encourage thoughtful engagement with the world.'],['Our approach','Combine accessible learning, careful research, practical exercises and student collaboration.'],['Our values','Intellectual honesty, evidence-led thinking, respect and clarity.']]}
}

function SpotTheTrap() {
  const [choice, setChoice] = useState('')
  const [revealed, setRevealed] = useState(false)
  const options = [
    ['A', 'The provider may change any term at any time without notice.'],
    ['B', 'The agreement starts on the date both parties sign it.'],
    ['C', 'Either party may ask for a written copy of the agreement.']
  ]
  return <section className="practice-exercise">
    <div className="exercise-heading"><div><div className="eyebrow dark"><span className="section-index">PRACTICE 01</span> CONTRACT REDLINING</div><h2>Spot the <em>trap.</em></h2><p>Read each clause carefully. Which one creates the clearest concern about fairness and predictability?</p></div><span className="exercise-label">BEGINNER · 2 MIN</span></div>
    <div className="exercise-panel">
      <div className="exercise-panel-top"><span>SCENARIO / SERVICE AGREEMENT</span><span>01 — 03</span></div>
      <p className="exercise-instruction">Select the clause you would want to question before agreeing.</p>
      <div className="clause-list">{options.map(([id,copy])=><button key={id} className={choice===id?'clause-option selected':'clause-option'} onClick={()=>{setChoice(id);setRevealed(false)}}><span>{id}</span><p>{copy}</p><i>{choice===id?'SELECTED':'SELECT'}</i></button>)}</div>
      <div className="exercise-actions"><button className="button-primary" disabled={!choice} onClick={()=>setRevealed(true)}>Check my reasoning <ArrowUpRight size={16}/></button><button className="exercise-reset" onClick={()=>{setChoice('');setRevealed(false)}}>Reset exercise</button></div>
      {revealed && <div className={choice==='A'?'exercise-feedback correct':'exercise-feedback'}><b>{choice==='A'?'Good catch.':'Take another look.'}</b><p>{choice==='A'?'Clause A gives one party broad power to change the agreement without warning or agreement from the other party. That creates uncertainty. A careful reader would ask what changes are allowed, how notice is given and whether both parties must agree.':'The strongest concern is clause A. Look for language that gives one party broad discretion while leaving the other party without notice, a clear process or a meaningful choice.'}</p><small>SKILL NOTE · IDENTIFYING ONE-SIDED TERMS</small></div>}
    </div>
    <p className="exercise-disclaimer">Learning exercise only. This is a simplified fictional example, not legal advice or a substitute for reviewing an actual agreement.</p>
  </section>
}

const guideModules = [
  {
    id: 'foundations', number: '01', title: 'Foundations of law', level: 'START HERE',
    summary: 'Understand what law is, why societies create it and how legal rules are organised.',
    lessons: [
      ['What is law?', 'Explore how laws create shared rules, protect interests, resolve disputes and set limits on public power.', 'How is a legal rule different from a social custom?'],
      ['Sources of law', 'An introduction to constitutions, legislation, delegated rules, judicial decisions and other recognised sources.', 'Why does the source of a rule matter when you are researching it?'],
      ['Civil and criminal law', 'Compare the broad purposes of civil disputes and criminal proceedings, without treating every disagreement as a crime.', 'Who brings a civil claim, and who prosecutes a criminal case?']
    ]
  },
  {
    id: 'constitution', number: '02', title: 'The Indian Constitution', level: 'CORE KNOWLEDGE',
    summary: 'Meet the constitutional framework that structures public institutions and protects rights.',
    lessons: [
      ['The Preamble', 'Read the Preamble as an introduction to the Constitution’s values and objectives.', 'Choose one constitutional value and explain what it could mean in public life.'],
      ['Fundamental Rights', 'An overview of the rights in Part III and the idea that public power is subject to constitutional limits.', 'Why might a right need a remedy as well as recognition?'],
      ['Directive Principles & duties', 'Understand the role of Directive Principles of State Policy and Fundamental Duties in the constitutional framework.', 'How can guiding principles influence public policy?']
    ]
  },
  {
    id: 'institutions', number: '03', title: 'Institutions & justice', level: 'HOW THE SYSTEM WORKS',
    summary: 'Explore the roles of legislatures, executives, courts and the wider justice system.',
    lessons: [
      ['Separation of powers', 'Learn why law-making, administration and adjudication are distributed across institutions.', 'What risks arise when too much power is concentrated in one place?'],
      ['The court structure', 'A beginner’s map of the Supreme Court, High Courts and subordinate courts in India.', 'Why are appeals and different court levels important?'],
      ['How a case moves', 'A high-level overview of how disputes can reach courts and why procedure matters.', 'Why should a case summary distinguish allegations from findings?']
    ]
  },
  {
    id: 'research', number: '04', title: 'Legal research skills', level: 'BUILD YOUR METHOD',
    summary: 'Develop habits for reading legal sources, checking claims and communicating clearly.',
    lessons: [
      ['Read a judgment', 'Identify the court, date, material facts, issues, reasoning and final decision in a judgment.', 'Can you separate the court’s reasoning from a party’s argument?'],
      ['Check your sources', 'Prioritise primary legal materials, verify dates and courts, and use commentary as context rather than proof.', 'What would make a source authoritative for a particular legal claim?'],
      ['Build an argument', 'Make a focused claim, support it with reliable authority, address a counterargument and reach a reasoned conclusion.', 'What evidence could change your initial view?']
    ]
  }
]

function JurisGuide() {
  const [activeModule, setActiveModule] = useState('foundations')
  const [activeLesson, setActiveLesson] = useState(0)
  const [completed, setCompleted] = useState([])
  const module = guideModules.find(item => item.id === activeModule) || guideModules[0]
  const lessonKey = (lessonIndex) => module.id + ':' + lessonIndex
  const doneCount = completed.length
  const totalLessons = guideModules.reduce((total, item) => total + item.lessons.length, 0)
  const lesson = module.lessons[activeLesson]

  const chooseModule = (id) => { setActiveModule(id); setActiveLesson(0) }
  const toggleComplete = () => {
    const key = lessonKey(activeLesson)
    setCompleted(current => current.includes(key) ? current.filter(item => item !== key) : [...current, key])
  }

  return <section className="juris-guide">
    <div className="guide-intro-row">
      <div><div className="eyebrow dark"><span className="section-index">THE LEARNING PATH</span> FOUR FOUNDATIONAL MODULES</div><h2>Learn the law.<br/><em>Learn how to think.</em></h2><p>Work through short lessons in any order. Each lesson introduces a concept, then gives you a question to consider.</p></div>
      <div className="guide-progress"><span>YOUR LEARNING CHECKLIST</span><b>{doneCount}<small> / {totalLessons}</small></b><div className="guide-progress-track"><i style={{width: (doneCount / totalLessons * 100) + '%'}}/></div><small>Lessons marked complete on this visit</small></div>
    </div>
    <div className="guide-workspace">
      <aside className="guide-modules" aria-label="Learning modules">
        {guideModules.map(item => <button key={item.id} className={activeModule === item.id ? 'guide-module active' : 'guide-module'} onClick={() => chooseModule(item.id)}>
          <span>{item.number}</span><div><b>{item.title}</b><small>{item.level}</small></div><ChevronRight size={17}/>
        </button>)}
      </aside>
      <div className="guide-learning-panel">
        <div className="guide-module-heading"><span>{module.number} / 04 · {module.level}</span><h3>{module.title}</h3><p>{module.summary}</p></div>
        <div className="guide-lesson-list">
          {module.lessons.map(([title, description, prompt], index) => <button key={title} className={activeLesson === index ? 'guide-lesson active' : 'guide-lesson'} onClick={() => setActiveLesson(index)} aria-expanded={activeLesson === index}>
            <span className="guide-lesson-number">{String(index + 1).padStart(2, '0')}</span><span className="guide-lesson-name">{title}</span><span className={completed.includes(lessonKey(index)) ? 'guide-lesson-state done' : 'guide-lesson-state'}>{completed.includes(lessonKey(index)) ? 'DONE' : activeLesson === index ? 'OPEN' : '+'}</span>
            {activeLesson === index && <span className="guide-lesson-detail"><span>{description}</span><span className="guide-question"><b>THINK ABOUT IT</b>{prompt}</span></span>}
          </button>)}
        </div>
        <div className="guide-lesson-actions"><span>{completed.includes(lessonKey(activeLesson)) ? 'You marked this lesson complete.' : 'Take a moment to reflect on the question.'}</span><button onClick={toggleComplete}>{completed.includes(lessonKey(activeLesson)) ? 'Undo completion' : 'Mark lesson complete'} <ArrowRight size={15}/></button></div>
      </div>
    </div>
    <p className="exercise-disclaimer">The Juris Guide is an introductory educational resource, not legal advice. Constitutional and legal materials can change; verify current law using official sources when researching a specific issue.</p>
  </section>
}

function CaseFileFramework() {
  const sections = [
    { number: '01', title: 'Background & context', detail: 'Set out the relevant events, parties and procedural history. Separate established facts from disputed claims.' },
    { number: '02', title: 'Legal issues', detail: 'Frame the precise questions the court was asked to decide. Keep each issue focused and neutral.' },
    { number: '03', title: 'Arguments', detail: 'Summarise the main submissions from each side fairly, using sources rather than assumptions.' },
    { number: '04', title: 'Court’s reasoning', detail: 'Explain the legal principles applied and how the court connected them to the facts.' },
    { number: '05', title: 'Decision & outcome', detail: 'Record what the court decided, the order made and any relevant procedural result.' },
    { number: '06', title: 'Why it matters', detail: 'Explain the decision’s significance and limits without overstating its wider effect.' }
  ]
  const [expanded, setExpanded] = useState('01')
  return <section className="case-framework">
    <div className="case-framework-heading">
      <div><div className="eyebrow dark"><span className="section-index">THE CLARION METHOD</span> A CONSISTENT READING FRAMEWORK</div><h2>Inside a <em>case file.</em></h2><p>Every published case analysis will use a clear structure, so readers can follow the facts, identify the legal questions and understand the reasoning.</p></div>
      <div className="case-framework-stamp"><Scale size={24}/><span>READ<br/>ANALYSE<br/>UNDERSTAND</span></div>
    </div>
    <div className="case-steps">
      {sections.map((item)=><button className={expanded===item.number?'case-step expanded':'case-step'} key={item.number} onClick={()=>setExpanded(expanded===item.number?'':item.number)} aria-expanded={expanded===item.number}>
        <span className="case-step-number">{item.number}</span><span className="case-step-title">{item.title}</span><span className="case-step-toggle">{expanded===item.number?'−':'+'}</span>
        {expanded===item.number && <span className="case-step-detail">{item.detail}</span>}
      </button>)}
    </div>
    <div className="case-library-empty"><div className="empty-icon"><Layers3 size={22}/></div><div><b>No case files published yet</b><p>When researched case files are ready, they will appear here with their sources and full analysis. We won’t present fictional cases as real judgments.</p></div><span className="empty-status">LIBRARY IN DEVELOPMENT</span></div>
    <p className="exercise-disclaimer">Educational resource only. Case summaries are intended for learning and are not legal advice.</p>
  </section>
}


const journalCategories = ['All writing', 'Legal explainers', 'Case commentary', 'Research & policy', 'Student perspectives']

function ClarionJournal() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All writing')
  const hasQuery = query.trim().length > 0
  return <section className="journal-library" aria-label="Journal publication library">
    <div className="journal-tools">
      <label className="journal-search">
        <Search size={18}/>
        <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search titles, topics or keywords" aria-label="Search journal publications"/>
        {hasQuery && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={16}/></button>}
      </label>
      <div className="journal-filter-label"><span>FILTER BY CATEGORY</span><span>0 PUBLISHED</span></div>
      <div className="journal-filters" role="group" aria-label="Filter publications by category">
        {journalCategories.map(item => <button type="button" key={item} className={category === item ? 'journal-filter active' : 'journal-filter'} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
      </div>
    </div>
    <div className="journal-empty">
      <div className="journal-empty-icon"><BookOpen size={25}/></div>
      <span className="journal-empty-kicker">{hasQuery ? 'NO MATCHING PUBLICATIONS' : category === 'All writing' ? 'THE JOURNAL IS OPENING SOON' : category.toUpperCase()}</span>
      <h2>{hasQuery ? 'No results yet.' : 'Good research takes time.'}</h2>
      <p>{hasQuery ? 'There are no published articles matching that search. Try another keyword or clear the search to return to the full journal.' : 'The Clarion Journal is being prepared for carefully researched student writing. Articles will appear here once they are ready to publish.'}</p>
      {hasQuery ? <button className="journal-clear" onClick={() => { setQuery(''); setCategory('All writing') }}>Clear search and filters <ArrowRight size={15}/></button> : <span className="journal-empty-status"><i/> NO ARTICLES PUBLISHED YET</span>}
    </div>
    <div className="journal-editorial-note"><ShieldCheck size={17}/><p><b>Editorial standard</b><br/>Every contribution should be original, evidence-led, clearly sourced and written for learning. Categories are ready; no sample or placeholder articles are displayed.</p></div>
  </section>
}

function Interior({page,go}) {
  const data=pageContent[page]||pageContent.discover
  return <main className="interior">
    <section className="interior-hero"><div className="interior-orb"/><div className="eyebrow"><span className="status-dot"/>{data.kicker}</div><div className="interior-title-row"><div><div className="page-number">{data.num} / 07</div><h1>{data.title}<br/><em>{data.emphasis}</em></h1></div><p>{data.intro}</p></div><div className="interior-rule"><span/><span>CLARION LEGAL SOCIETY</span><span/></div></section>
    <section className="interior-body"><div className="eyebrow dark"><span className="section-index">EXPLORE</span> WHAT YOU'LL FIND</div>{page==='journal' && <ClarionJournal/>}{page==='guide' && <JurisGuide/>}{page==='practice' && <SpotTheTrap/>}{page==='cases' && <CaseFileFramework/>}<div className="interior-grid">{data.blocks.map(([title,desc],i)=><article className="interior-card" key={title}><span>0{i+1}</span><ArrowUpRight size={18}/><h2>{title}</h2><p>{desc}</p></article>)}</div><div className="note-panel"><Sparkles size={18}/><p><b>Content is being developed.</b><br/>This space will grow with carefully researched and reviewed student contributions. No placeholder articles or fictional case studies are presented as real material.</p></div><button className="back-link" onClick={()=>go('home')}><ArrowRight size={16}/> Back to the Clarion homepage</button></section>
  </main>
}

function Footer({go}) {
  return <footer className="footer"><div className="footer-top"><div><Brand onClick={()=>go('home')}/><p>A youth-led space for legal research,<br/>awareness and thoughtful action.</p></div><div className="footer-links"><div><b>EXPLORE</b>{navItems.slice(0,4).map(([label,id])=><button key={id} onClick={()=>go(id)}>{label}</button>)}</div><div><b>CLARION</b>{navItems.slice(4).map(([label,id])=><button key={id} onClick={()=>go(id)}>{label}</button>)}</div></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} CLARION LEGAL SOCIETY</span><span>CLARITY IN THOUGHT. INTEGRITY IN JUSTICE.</span><span>EDUCATIONAL RESOURCE · NOT LEGAL ADVICE</span></div></footer>
}

function readPageFromHash() {
  const candidate = window.location.hash.replace(/^#\/?/, '')
  return ['home', ...navItems.map(([, id]) => id)].includes(candidate) ? candidate : 'home'
}

export default function App() {
  const [page, setPage] = useState(() => readPageFromHash())

  useEffect(() => {
    const syncPage = () => setPage(readPageFromHash())
    window.addEventListener('popstate', syncPage)
    window.addEventListener('hashchange', syncPage)
    return () => {
      window.removeEventListener('popstate', syncPage)
      window.removeEventListener('hashchange', syncPage)
    }
  }, [])

  const go = (id) => {
    const nextPage = ['home', ...navItems.map(([, key]) => key)].includes(id) ? id : 'home'
    if (nextPage !== page) {
      window.history.pushState({ page: nextPage }, '', nextPage === 'home' ? window.location.pathname : `#${nextPage}`)
      setPage(nextPage)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <div className="app">
    <Header page={page} go={go}/>
    {page === 'home' ? <Home go={go}/> : <Interior page={page} go={go}/>}
    <Footer go={go}/>
  </div>
}