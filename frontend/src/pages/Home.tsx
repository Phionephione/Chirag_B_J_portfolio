import { profile, stats, marquee } from '../data/portfolio';
import { Reveal, Count, Chips, NextPage, go } from '../components/ui';

export default function Home() {
  const seq = [...marquee, ...marquee];
  return <div className="page on">
    <div className="kicker">Page 01 / 04 — Home <span className="r">Full-Stack · AI-Native · Bengaluru, India</span></div>
    <div style={{ height: 22 }} />
    <div className="bento">
      <Reveal className="card hero-main tilt hero-in">
        <span className="avail"><i />Open to opportunities · Bengaluru, India</span>
        <h1>Chirag B J<br /><span className="serif">builds fast,</span><br />intelligent<br />web products</h1>
        <p className="lede">I'm a <b>Full-Stack Engineer</b> shipping products people actually use — <b>React.js &amp; TypeScript</b> with an <b>AI-native workflow</b>: Cursor, Claude Code and sharp prompt engineering. From <b>edge ML on NVIDIA Jetson</b> to forecasting dashboards and job aggregators, I turn ambiguous problems into fast, working software.</p>
        <div className="btnrow">
          <a className="btn primary" href="#/projects" onClick={e => { e.preventDefault(); go('projects'); }}>See my projects ↗</a>
          <a className="btn ghost" href={`mailto:${profile.email}`}>✉ {profile.email}</a>
        </div>
        <div className="socialrow">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.website} target="_blank" rel="noreferrer">chiragbj.vercel.app ↗</a>
        </div>
      </Reveal>
      <Reveal className="card hero-side now tilt hero-in">
        <div><div className="eyebrow">Right now</div><div className="big">MCA, I Semester<br /><span className="serif">REVA University</span></div>
        <p>Levelling up in Bengaluru while continuing to build and ship real products alongside college.</p></div>
        <Chips items={['MCA · REVA', 'BCA · CGPA 7.44']} />
      </Reveal>
      <Reveal className="card hero-side loc tilt hero-in">
        <div><div className="eyebrow">Based in</div><div className="big">Bengaluru,<br /><span className="serif">India</span></div>
        <p>Full-stack engineer · AI-native developer · edge-ML tinkerer. Working everywhere.</p></div>
        <Chips items={['React + TypeScript', 'Edge ML']} />
      </Reveal>
      {stats.map(s => <Reveal key={s.label} className="card stat tilt hero-in">
        <div className="num"><Count target={s.target} prefix={s.prefix} suffix={s.suffix} /></div>
        <div className="lbl">{s.label}</div></Reveal>)}
      <Reveal className="card code tilt">
        <div className="bar"><i style={{ background: '#f472b6' }} /><i style={{ background: '#fb923c' }} /><i style={{ background: '#34d399' }} /><span>chirag.ts</span></div>
        <div><span className="c">// whoami</span><br /><span className="k">const</span> <span className="v">chirag</span> = {'{'}<br />
        &nbsp;&nbsp;role: <span className="s">"Full-Stack Engineer"</span>,<br />
        &nbsp;&nbsp;stack: [<span className="s">"React"</span>, <span className="s">"TypeScript"</span>, <span className="s">"Node"</span>, <span className="s">"Python"</span>],<br />
        &nbsp;&nbsp;ai: <span className="s">"Cursor · Claude Code · Gemini"</span>,<br />
        &nbsp;&nbsp;cloud: [<span className="s">"AWS"</span>, <span className="s">"Docker"</span>, <span className="s">"K8s"</span>],<br />
        &nbsp;&nbsp;now: <span className="s">"MCA @ REVA University"</span>,<br />
        &nbsp;&nbsp;coffee: <span className="k">true</span>,<br />{'}'};<br />
        <span className="k">export default</span> <span className="f">ship</span>(chirag);</div>
      </Reveal>
      <Reveal className="card explore-intro">
        <div className="eyebrow">Inside this portfolio</div>
        <div className="big">Three more pages,<br /><span className="serif">one story.</span></div>
        <p>The internship and credentials, the live products, and the full toolbox — jump straight to what you came for.</p>
      </Reveal>
      {([['about','e1','/ 02 — PAGE TWO','About &','Experience','ADVI Group edge-ML internship, BCA + MCA education, and all 9 certifications & Forage simulations.'],
         ['projects','e2','/ 03 — PAGE THREE','Selected','Projects','Strategic-AI forecasting, Job-AI aggregator and Void Speak — live, deployed, clickable.'],
         ['skills','e3','/ 04 — PAGE FOUR','Skills &','Contact','The full toolbox with proficiency bars — and the fastest ways to reach me.']] as const).map(([p, cls, no, t, serif, d]) =>
        <a key={p} className={`card explore ${cls} tilt reveal in`} href={'#/' + p} onClick={e => { e.preventDefault(); go(p); }}>
          <span className="no">{no}</span><h3>{t} <span className="serif">{serif}</span></h3><p>{d}</p><span className="go">Open page →</span></a>)}
    </div>
    <div className="marquee" aria-hidden="true"><div className="mtrack">{seq.map((w, i) => <span key={i}>{w} <b>✦</b></span>)}</div></div>
    <NextPage page="about" label="About" serif="& experience" />
  </div>;
}
