import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import './styles.css';

const specializations = ['Computer Science Engineering', 'Artificial Intelligence & Machine Learning', 'Data Science'];
const specializationShort = ['COMPUTER SCIENCE', 'AI & MACHINE LEARNING', 'DATA SCIENCE'];
const navItems = [
  ['01', 'About me', '#about'], ['02', 'Education', '#education'], ['03', 'Results', '#achievements'],
  ['04', 'Technical skills', '#skills'], ['05', 'Interests', '#interests'], ['06', 'Projects', '#projects'], ['07', 'Contact', '#contact'],
];

function BlueprintArt({ stage = 0 }) {
  return <svg className="blueprint-art" viewBox="0 0 700 550" role="img" aria-label="An abstract computing blueprint with connected circuit paths and a central processor">
    <defs>
      <pattern id="microgrid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="currentColor" strokeWidth=".55" opacity=".28" /></pattern>
      <radialGradient id="chipGlow"><stop stopColor="#fff6d9" stopOpacity=".28" /><stop offset="1" stopColor="#fff6d9" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width="700" height="550" fill="url(#microgrid)" />
    <circle cx="355" cy="260" r="207" fill="url(#chipGlow)" />
    <g fill="none" stroke="currentColor" strokeWidth="1.1" opacity=".73">
      <path d="M32 320h144v-58h94v-39h76M666 320H520v-58h-94v-39h-76M355 28v92m0 330v72M128 142h100v49h72m310-49H510v49h-72" />
      <path d="M48 403h113v-44h108v-48h46m337 92H541v-44H433v-48h-46" strokeDasharray="2 7" />
      <path d="M163 118v-48h74m300 48V70h-74M175 461v41h86m268-41v41h-86" />
      <circle cx="176" cy="262" r="4" fill="currentColor"/><circle cx="520" cy="262" r="4" fill="currentColor" />
      <circle cx="355" cy="120" r="4" fill="currentColor"/><circle cx="355" cy="450" r="4" fill="currentColor" />
    </g>
    <g transform="translate(355 275)">
      <rect x="-116" y="-116" width="232" height="232" rx="8" fill="#f3ead0" stroke="#fff8e3" strokeWidth="2" />
      <rect x="-98" y="-98" width="196" height="196" rx="3" fill="var(--chip-ink, #193c7c)" stroke="#284f91" />
      <path d="M-83-73H83M-83-58H83M-83 71H83M-73-83V83M73-83V83" stroke="#9eb5d2" strokeWidth="1" opacity=".5" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.g key={stage} initial={{ opacity: 0, scale: .72 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.16 }} transition={{ duration: .42, ease: [.22,.61,.36,1] }} style={{ transformBox: 'fill-box', transformOrigin: 'center' }} fill="none" stroke="#f3ead0" strokeWidth="3" strokeLinejoin="round">
          {stage === 0 && <><path d="M-43-34h-22v68h22m86-68h22v68H43M-23 0h46"/><path d="M-15-16 0-31 15-16M-15 16 0 31 15 16" strokeWidth="2"/></>}
          {stage === 1 && <><path d="M-42-33 0 0 42-33M-42-33 0 33 42 33M-42 0 0 0 42 0" strokeWidth="1.6" opacity=".85"/><circle cx="-42" cy="-33" r="7" fill="#193c7c"/><circle cx="-42" cy="0" r="7" fill="#193c7c"/><circle cx="-42" cy="33" r="7" fill="#193c7c"/><circle cx="0" cy="-33" r="7" fill="#193c7c"/><circle cx="0" cy="0" r="9" fill="#f3ead0"/><circle cx="0" cy="33" r="7" fill="#193c7c"/><circle cx="42" cy="-33" r="7" fill="#193c7c"/><circle cx="42" cy="0" r="7" fill="#193c7c"/><circle cx="42" cy="33" r="7" fill="#193c7c"/></>}
          {stage === 2 && <><path d="M-49 39h98M-49 39v-76" strokeWidth="2"/><rect x="-37" y="9" width="13" height="30" rx="2" fill="#f3ead0" stroke="none"/><rect x="-7" y="-8" width="13" height="47" rx="2" fill="#e5cd8e" stroke="none"/><rect x="23" y="-29" width="13" height="68" rx="2" fill="#f3ead0" stroke="none"/><path d="m-31 0 29-16 29-19" stroke="#e3cf91" strokeWidth="2"/><circle cx="-31" cy="0" r="3" fill="#e3cf91"/><circle cx="-2" cy="-16" r="3" fill="#e3cf91"/><circle cx="27" cy="-35" r="3" fill="#e3cf91"/></>}
        </motion.g>
      </AnimatePresence>
      <circle cx="0" cy="0" r="138" fill="none" stroke="var(--gold, #e3cf91)" strokeWidth="1" strokeDasharray="3 8" />
      {[-72,-48,-24,0,24,48,72].map(x=><g key={x}><path d={`M${x} -116v-18M${x} 116v18`} stroke="#f3ead0" strokeWidth="2"/><path d={`M-116 ${x}h-18M116 ${x}h18`} stroke="#f3ead0" strokeWidth="2"/></g>)}
    </g>
    <g fontFamily="monospace" fontSize="10" fill="currentColor" opacity=".76"><text x="34" y="302">INPUT / SIGNAL</text><text x="530" y="302">MODEL / OUTPUT</text><text x="382" y="111">0{stage + 1} · {specializationShort[stage]}</text><text x="270" y="483">SYSTEMS / IDEAS / PEOPLE</text></g>
    <g fill="#f3ead0"><circle cx="32" cy="320" r="3"/><circle cx="666" cy="320" r="3"/><circle cx="355" cy="28" r="3"/><circle cx="355" cy="522" r="3"/></g>
  </svg>;
}

function SectionHead({ label, title, note }) {
  return <div className="section-head"><div><p className="eyebrow"><span>{label}</span></p><h2>{title}</h2></div>{note && <p className="section-note">{note}</p>}</div>;
}

function App() {
  const [specialIndex, setSpecialIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setSpecialIndex(i => (i + 1) % specializations.length), 4200);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => { window.clearInterval(timer); window.removeEventListener('scroll', onScroll); };
  }, []);

  const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .18 }, transition: { duration: .75, ease: [.22,.61,.36,1] } };
  return <>
    <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Rahul G N, back to top">Rahul G N<span className="wordmark-dot">.</span></a>
      <div className="header-right"><span className="header-coordinate">BENGALURU · INDIA</span><button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(v => !v)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}><i/><i/><span>{menuOpen ? 'Close' : 'Menu'}</span></button></div>
    </header>

    <AnimatePresence>
      {menuOpen && <motion.div className="menu-sheet" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .6, ease: [.76,0,.24,1] }}>
        <div className="menu-sheet-inner"><p className="eyebrow"><span>INDEX / 07</span></p><nav>{navItems.map(([n,label,href], i)=><motion.a key={n} href={href} onClick={() => setMenuOpen(false)} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .13 + i * .055 }}><small>{n}</small>{label}<span>↗</span></motion.a>)}</nav><p className="sheet-foot">A student of systems, stories, and what comes next.</p></div>
      </motion.div>}
    </AnimatePresence>

    <main id="top" className={`blueprint-page theme-stage-${specialIndex}`}>
      <section className="hero-section">
        <div className="hero-inner shell">
          <div className="hero-copy">
            <motion.p className="hero-kicker" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}><span className="kicker-line"/> CURIOUS BY NATURE · ENGINEER IN THE MAKING</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .18 }}><span className="title-line">Ideas into</span><span className="title-line title-italic">possibility.</span></motion.h1>
            <div className="specialization-box"><span className="micro-label">CURRENTLY EXPLORING</span><AnimatePresence mode="wait"><motion.div key={specialIndex} className="specialization" initial={{ opacity: 0, y: 14, filter: 'blur(5px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }} transition={{ duration: .48 }}>{specializations[specialIndex]}</motion.div></AnimatePresence><span className="spec-index">0{specialIndex + 1} / 03</span></div>
            <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }}>I’m <strong>Rahul G N</strong>, a first-year Computer Science and Engineering (Data Science) student at BMS College of Engineering. I’m curious about how software, data, and intelligent systems can make useful ideas real.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .7 }}><a className="cream-button" href="#about">Read my story <span>↓</span></a><a className="quiet-link" href="#projects">Explore my work <span>↗</span></a></motion.div>
          </div>
          <motion.div className="art-wrap" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.05, delay: .2 }}><div className="art-orbit"><span>R</span></div><BlueprintArt stage={specialIndex}/><div className="art-caption"><span>FIG. 0{specialIndex + 1}</span><span>{specializationShort[specialIndex]} / A FIELD OF POSSIBILITIES</span></div></motion.div>
        </div>
        <div className="hero-meta shell"><div><small>STUDENT</small><span>Rahul G N</span></div><div><small>DISCIPLINE</small><span>Computer Science and Engineering (Data Science)</span></div><div><small>INSTITUTE</small><span>BMS College of Engineering</span></div><div className="hero-coordinates"><span>SOFTWARE</span><span>AI · DATA</span></div></div>
        <a href="#about" className="scroll-cue"><span className="scroll-cue-line"/> SCROLL TO EXPLORE</a>
      </section>

      <section id="about" className="content-section about-section shell">
        <motion.div {...reveal}><SectionHead label="01 / A LITTLE ABOUT ME" title={<>One curiosity.<br/><em>Many directions.</em></>} note="Learning how the pieces fit together — one question, one experiment, one small build at a time."/></motion.div>
        <div className="about-grid">
          <motion.div className="portrait-card" {...reveal}><motion.div className="portrait-frame" initial={{ clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }} viewport={{ once: true, amount: .35 }} transition={{ duration: 1.05, ease: [.76,0,.24,1] }} whileHover={{ scale: 1.018, transition: { duration: .45 } }}><motion.img src="./rahul-gn.jpg" alt="Rahul G N" initial={{ scale: 1.15, filter: 'grayscale(100%) blur(5px)' }} whileInView={{ scale: 1, filter: 'grayscale(18%) blur(0px)' }} whileHover={{ scale: 1.055, filter: 'grayscale(0%) blur(0px)' }} viewport={{ once: true }} transition={{ duration: 1.15, ease: [.22,.61,.36,1] }} /></motion.div><div className="portrait-caption"><span>RAHUL G N</span><span>STUDENT · BUILDER · LEARNER</span></div><div className="portrait-stamp">RGN<br/>01—</div></motion.div>
          <motion.div className="about-copy" {...reveal}><p className="lead-copy">I’m at the beginning of my engineering journey, with a lot to learn and plenty I’m excited to explore.</p><p>My interests span app development, web development, artificial intelligence, data science, and emerging technology. I enjoy seeing how a thoughtful idea can grow into something people can use.</p><p>For now, I’m building strong foundations in computer science and staying curious about the tools and ideas shaping what comes next.</p><div className="about-facts"><div><small>STUDYING</small><strong>B.E. · CSE (Data Science)</strong></div><div><small>BASED IN</small><strong>Bengaluru, India</strong></div><div><small>ALWAYS EXPLORING</small><strong>Software · AI · Data</strong></div></div></motion.div>
        </div>
      </section>

      <section id="education" className="content-section education-section">
        <div className="shell"><motion.div {...reveal}><SectionHead label="02 / THE LEARNING PATH" title={<>Strong roots.<br/><em>Open horizons.</em></>} note="The places that shaped my learning so far — with room for everything still ahead."/></motion.div>
          <div className="education-timeline">
            {[['01','SCHOOL','Blossoms School','Class 10 · SSLC'],['02','PRE-UNIVERSITY','Vidya Mandir Independent PU College','Higher Secondary · 96.83%'],['03','UNDERGRADUATE','BMS College of Engineering','B.E. · Computer Science and Engineering (Data Science) · First year']].map(([n,level,school,detail],i)=><motion.article className={`edu-row ${i===2?'current':''}`} key={n} {...reveal}><div className="edu-number">{n}</div><div className="edu-info"><span className="micro-label">{level}</span><h3>{school}</h3><p>{detail}</p></div><div className="edu-symbol">{i===2?'↗':'＋'}</div></motion.article>)}
          </div>
          <div id="achievements" className="education-results">
            <motion.div {...reveal}><SectionHead label="ACADEMIC RESULTS" title={<>Progress,<br/><em>one milestone at a time.</em></>} note="My scores and entrance results, placed below the qualifications they belong to."/></motion.div>
            <div className="results-grid">
              <motion.article className="result-card result-feature" {...reveal}><span className="micro-label">HIGHER SECONDARY</span><strong>96.83<span>%</span></strong><span className="result-line"/><p>Vidya Mandir Independent PU College</p><small>PRE-UNIVERSITY</small></motion.article>
              <motion.article className="result-card" {...reveal}><span className="micro-label">SSLC BOARD</span><strong>96.32<span>%</span></strong><span className="result-line"/><p>Blossoms School</p><small>CLASS 10</small></motion.article>
              <motion.article className="result-card" {...reveal}><span className="micro-label">KCET</span><strong className="rank-number">3,902</strong><span className="result-line"/><p>Entrance examination rank</p><small>KARNATAKA</small></motion.article>
              <motion.article className="result-card" {...reveal}><span className="micro-label">COMEDK</span><strong className="rank-number">4,041</strong><span className="result-line"/><p>Entrance examination rank</p><small>UGET</small></motion.article>
              <motion.article className="result-card" {...reveal}><span className="micro-label">JEE MAIN</span><strong className="rank-number">92<span>%ile</span></strong><span className="result-line"/><p>Percentile</p><small>JEE</small></motion.article>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="content-section skills-section shell">
        <motion.div {...reveal}><SectionHead label="03 / TOOLS & FOUNDATIONS" title={<>Learning to<br/><em>make things work.</em></>} note="Skills will grow with practice. This is the toolkit I’m building from."/></motion.div>
        <div className="skills-grid">
          {[['01','PROGRAMMING','The building blocks',['Programming fundamentals','Problem solving','Data structures · learning']],['02','DEVELOPMENT','Making for the web and beyond',['Web development','App development','Interfaces & user experience']],['03','INTELLIGENT SYSTEMS','Exploring the field',['Artificial intelligence','Machine learning','Data science']]].map(([n,title,desc,tags])=><motion.article className="skill-card" key={n} {...reveal}><span className="skill-num">{n}</span><span className="micro-label">{title}</span><h3>{desc}</h3><div className="skill-tags">{tags.map(t=><span key={t}>{t}</span>)}</div><div className="card-rule"/></motion.article>)}
        </div>
      </section>

      <section id="interests" className="content-section interests-section">
        <div className="shell"><motion.div {...reveal}><SectionHead label="04 / WHAT SPARKS MY CURIOSITY" title={<>Different fields.<br/><em>Shared questions.</em></>} note="I like connecting ideas across disciplines and discovering what becomes possible at the intersections."/></motion.div>
          <div className="interest-list">{[
            ['01','APP DEVELOPMENT','Small screens, big possibilities. I’m interested in how mobile apps turn everyday needs into simple, useful experiences.','◌'],
            ['02','WEB DEVELOPMENT','I enjoy the idea of building for the open web — designing thoughtful pages and bringing them to life with code.','⌘'],
            ['03','AI & MACHINE LEARNING','How can systems learn from examples and help people think or work differently? That question keeps me exploring.','∿'],
            ['04','DATA SCIENCE','Data can reveal patterns we might miss. I’m keen to learn how to make sense of it and use it well.','⠿'],
            ['05','EMERGING TECHNOLOGY','New tools change what people can create. I like keeping up, asking questions, and imagining what could come next.','✳'],
          ].map(([n,title,desc,glyph])=><motion.article className="interest-row" key={n} {...reveal}><span className="interest-n">{n}</span><span className="interest-glyph">{glyph}</span><div className="interest-copy"><h3>{title}</h3><p>{desc}</p></div><span className="interest-arrow">↗</span></motion.article>)}</div>
        </div>
      </section>

      <section id="projects" className="content-section projects-section shell">
        <motion.div {...reveal}><SectionHead label="05 / THE WORKSHOP" title={<>The next idea<br/><em>starts here.</em></>} note="A space for the things I’ll make, test, and learn from along the way."/></motion.div>
        <motion.div className="project-placeholder" {...reveal}><div className="project-drawing"><div className="project-ring ring-a"/><div className="project-ring ring-b"/><span>01</span><div className="project-cross">＋</div><div className="project-drawing-caption">IDEA → EXPERIMENT → BUILD</div></div><div className="project-description"><span className="micro-label">WORK IN PROGRESS</span><h3>Room to build<br/><em>something useful.</em></h3><p>I’m developing my skills and looking for the right ideas to turn into projects. This section will grow as I make things worth sharing.</p><a href="#contact" className="arrow-link">Have an idea to explore? <span>↗</span></a></div></motion.div>
      </section>

      <section id="contact" className="contact-section shell">
        <motion.div className="contact-card" {...reveal}><div className="contact-ornament"><BlueprintArt stage={specialIndex}/></div><div className="contact-copy"><p className="eyebrow"><span>07 / THE NEXT CHAPTER</span></p><h2>A lot to learn.<br/><em>Even more to explore.</em></h2><p>I’m at the start of the journey and always glad to connect with people who enjoy learning, making, and sharing ideas.</p><div className="contact-actions"><a href="https://www.linkedin.com/in/rahul-g-n-a16621420/" target="_blank" rel="noreferrer" className="cream-button">Connect on LinkedIn <span>↗</span></a><a href="https://github.com/rahulgowdagn575-ops/portfolio-" target="_blank" rel="noreferrer" className="quiet-link">See my GitHub <span>↗</span></a><a href="#top" className="quiet-link">Back to the beginning <span>↑</span></a></div></div></motion.div>
      </section>
    </main>

    <footer className="site-footer"><div className="footer-top shell"><a className="wordmark" href="#top">Rahul G N<span className="wordmark-dot">.</span></a><span>COMPUTER SCIENCE · DATA · CURIOSITY</span><a href="#top" className="backtop">BACK TO TOP ↑</a></div><div className="footer-bottom shell"><span>© {new Date().getFullYear()} RAHUL G N</span><span>BUILT WITH CURIOSITY</span><span>BMS COLLEGE OF ENGINEERING</span></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);

