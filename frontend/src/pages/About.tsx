import { credentials } from '../data/portfolio';
import { Reveal, Count, Chips, NextPage, go } from '../components/ui';

export default function About() {
  return <div className="page on">
    <div className="kicker">Page 02 / 04 — About &amp; Experience <span className="r">Career · Education · Bengaluru</span></div>
    <div className="pagehead"><div className="row"><h1>The story<br /><span className="serif">so far.</span></h1><div className="bignum">02</div></div>
      <p className="lede">Engineer first, student again — currently in my <b>MCA at REVA University</b> after shipping edge-AI systems in industry. This page is the full record: the internship, the degrees and the credentials.</p></div>
    <div className="bento">
      <Reveal className="card who tilt">
        <div className="eyebrow">Who I am · ( Profile )</div>
        <div className="big">Engineer first. <span className="serif">AI-native always.</span></div>
        <p>I'm <b>CHIRAG B J</b>, a full-stack engineer focused on <b>React.js &amp; TypeScript</b>, building fast, intelligent web products with an AI-native workflow — <b>Cursor, Claude Code and prompt engineering</b> woven into how I design, build and ship.</p>
        <p>I build at the seam of product engineering and applied AI — typed front-ends, pragmatic back-ends, and models that run where the user actually is, even on the edge. At <b>ADVI Group</b> I deployed edge ML models on NVIDIA Jetson. Now I'm in <b>MCA I Semester at REVA University, Bengaluru</b>, deepening the computer-science foundations behind the products I ship.</p>
        <Chips items={['Bengaluru, India','MCA · REVA','React + TypeScript','Prompt Engineering']} />
      </Reveal>
      <Reveal className="card hero-side now tilt">
        <div><div className="eyebrow">Currently</div><div className="big">MCA, I Semester<br /><span className="serif">REVA University</span></div>
        <p>Studying in Bengaluru and still building — products, prototypes and everything in between.</p></div>
        <Chips items={['2026 — Present','BCA · CGPA 7.44 / 10']} />
      </Reveal>
      {[['FE','Frontend craft','Responsive, animated interfaces in React + TypeScript — dashboards, aggregators and product UIs that feel instant.'],
        ['AI','AI integration','Gemini-powered features, edge ML on NVIDIA Jetson, and AI-native workflows that multiply shipping speed.'],
        ['☁','Ship & scale','Node, Flask, PostgreSQL and MongoDB backends, containerised with Docker & Kubernetes, deployed via CI/CD on AWS.']].map(([ic,t,d]) =>
        <Reveal key={t} className="card pillar tilt"><div className="ic">{ic}</div><h3>{t}</h3><p>{d}</p></Reveal>)}
    </div>
    <section className="block">
      <div className="sec-head"><div><div className="eyebrow">Work experience · ( Career )</div><h2>Where I've <span className="serif">shipped</span></h2></div>
        <p className="hint">Two months, five builds, numbers that moved.</p></div>
      <div className="bento">
        <Reveal className="card exp tilt">
          <div className="when">DEC 2025 — JAN 2026</div>
          <div className="big" style={{ marginTop: 8 }}>AI/ML Intern · <span className="serif">ADVI Group</span></div>
          <p>Deploying intelligence to the edge — automotive systems on NVIDIA Jetson hardware.</p>
          <ul>
            <li>Deployed <b>edge ML models on NVIDIA Jetson</b>, lifting inference speed by <b>+25%</b>.</li>
            <li>Built an <b>adaptive cruise-control (ACC) simulator</b> reaching <b>95% accuracy</b>.</li>
            <li>Redesigned <b>HMI flows</b>, cutting driver cognitive overload by <b>15%</b>.</li>
            <li>Containerised dev environments with <b>Docker &amp; Kubernetes</b> — <b>40% faster</b> onboarding.</li>
            <li>Delivered <b>5 production builds in a single 10-day sprint</b>.</li>
          </ul>
        </Reveal>
        <div className="exp-metrics">
          {([[25,'+','%','Inference speed on Jetson'],[95,'','%','ACC simulator accuracy'],[15,'−','%','HMI cognitive overload'],[40,'−','%','Onboarding time']] as const).map(([t,p,s,l]) =>
            <Reveal key={l} className="card tilt"><div className="num"><Count target={t} prefix={p} suffix={s} /></div><div className="lbl">{l}</div></Reveal>)}
        </div>
      </div>
    </section>
    <section className="block">
      <div className="sec-head"><div><div className="eyebrow">Journey</div><h2>Education &amp; <span className="serif">credentials</span></h2></div>
        <p className="hint">A BCA behind me, an MCA in progress, and nine credentials below.</p></div>
      <div className="bento">
        <Reveal className="card edu current tilt"><div className="when">2026 — PRESENT · CURRENT</div>
          <div className="big" style={{ marginTop: 8 }}>MCA, I Semester — <span className="serif">REVA University</span></div>
          <p>Master of Computer Applications, Bengaluru — graduate study in computer applications.</p><Chips items={['Currently studying']} /></Reveal>
        <Reveal className="card edu tilt"><div className="when">2023 — 2026</div>
          <div className="big" style={{ marginTop: 8 }}>BCA — <span className="serif">KLE Society's</span> Degree College</div>
          <p>Bachelor of Computer Applications, Bengaluru. Graduated with a CGPA of <b>7.44 / 10</b>.</p><Chips items={['CGPA 7.44 / 10']} /></Reveal>
      </div>
    </section>
    <section className="block">
      <div className="sec-head"><div><div className="eyebrow">Certifications &amp; simulations · ( 09 credentials )</div>
        <h2>Every credential, <span className="serif">one by one</span></h2></div>
        <p className="hint">09 credentials — 3 certifications · 6 Forage job simulations.</p></div>
      <div className="bento">{credentials.map(([t,o,d,cert,note], i) => {
        const n = String(i + 1).padStart(2, '0');
        return <Reveal key={t} className={`card cred tilt ${cert ? 'cert' : ''}`}>
          <div className="top"><span className="no">/ {n} · {n} / 09</span><span className="tag">{cert ? 'Certification' : 'Forage'}</span></div>
          <h3>{t}</h3><p style={{ margin: 0 }}>{note}</p><div className="org">{o}</div><div className="date">{d}</div></Reveal>;
      })}</div>
    </section>
    <NextPage page="projects" label="Selected" serif="projects" />
    <a className="prevlink" href="#/home" onClick={e => { e.preventDefault(); go('home'); }}>← Back to Home</a>
  </div>;
}
