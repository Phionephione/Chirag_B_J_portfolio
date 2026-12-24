import { useEffect, useRef, useState, type FormEvent } from 'react';
import { bars, allSkills, profile } from '../data/portfolio';
import { Reveal, Chips, NextPage, go } from '../components/ui';

function SkillBars() {
  const ref = useRef<HTMLDivElement>(null); const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref}>{bars.map(([name, pct]) =>
    <div className="bar-row" key={name}><div className="lab"><span>{name}</span><span>{pct}%</span></div>
      <div className="track"><div className="fill" style={{ width: on ? pct + '%' : '0%' }} /></div></div>)}</div>;
}

function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = { name: fd.get('name'), email: fd.get('email'), message: fd.get('message') };
    setStatus('Sending…');
    try {
      const base = import.meta.env.VITE_API_URL ?? '';
      const r = await fetch(`${base}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await r.json().catch(() => null);
      if (!r.ok || !data?.ok) throw new Error(data?.detail || 'Send failed');
      setStatus('Message sent. I reply fast.'); form.reset();
    } catch (err) { setStatus(err instanceof Error && err.message !== 'Failed to fetch' ? err.message : `Backend offline — email me at ${profile.email}`); }
  };
  return <form className="contact-form" onSubmit={submit}>
    <input name="name" placeholder="Your name" required autoComplete="name" />
    <input name="email" type="email" placeholder="Your email" required autoComplete="email" />
    <textarea name="message" placeholder="Have an idea? Let's ship it." required rows={4} />
    <button className="btn primary" type="submit">Send message ↗</button>
    {status && <p className="form-status" role="status">{status}</p>}
  </form>;
}

export default function Skills() {
  return <div className="page on">
    <div className="kicker">Page 04 / 04 — Skills &amp; Contact <span className="r">Toolkit · Say Hello · Bengaluru</span></div>
    <div className="pagehead"><div className="row"><h1>The toolkit<br /><span className="serif">&amp; contact</span></h1><div className="bignum">04</div></div>
      <p className="lede">Everything I build with, in one index — then every way to reach me. Currently studying at <b>REVA</b> and open to building interesting things alongside it.</p></div>
    <div className="bento">
      <Reveal className="card bars"><div className="eyebrow">// Core proficiency</div><SkillBars /></Reveal>
      <Reveal className="card hero-side tilt" >
        <div><div className="eyebrow">AI-native workflow</div><div className="big">Cursor · Claude Code<br /><span className="serif">prompt-first</span></div>
        <p>AI woven into how I design, build and ship — from Gemini-powered features to edge ML on NVIDIA Jetson.</p></div>
        <Chips items={['Prompt Engineering','Gemini AI','Edge ML']} />
      </Reveal>
      {([['01','Frontend & Product',['TypeScript','React.js','Modern CSS','Responsive UI','Node.js']],
         ['02','Backend & Data',['Python','FastAPI','Flask','REST APIs','PostgreSQL','MongoDB','Atlas Search']],
         ['03','Cloud & DevOps',['AWS','Docker','Kubernetes','CI/CD','NVIDIA Jetson']],
         ['04','AI-Native',['Prompt Engineering','Cursor','Claude Code','Gemini AI','Edge ML']]] as const).map(([no,t,items]) =>
        <Reveal key={no} className="card skillgroup tilt"><div className="eyebrow">{no}</div><h3>{t}</h3><Chips items={items} /></Reveal>)}
      <Reveal className="card skillgroup tilt wide"><div className="eyebrow">Full index</div><h3>Everything, A–Z</h3><Chips items={allSkills} /></Reveal>
      <Reveal className="card contact">
        <div className="eyebrow" style={{ color: 'var(--cyan)' }}>Contact · Bengaluru, India</div>
        <h2>Let's build<br /><span className="serif">something real.</span></h2>
        <p className="lede">Have an idea? Let's ship it. Based in Bengaluru, working everywhere. The fastest way to reach me is email, and I reply fast.</p>
        <a className="mail" href={`mailto:${profile.email}`}>✉ {profile.email} ↗</a>
        <ContactForm />
        <div className="clinks">
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><div className="t">LinkedIn</div><div className="v">linkedin.com/in/chirag-bj ↗</div></a>
          <a href={profile.github} target="_blank" rel="noreferrer"><div className="t">GitHub</div><div className="v">github.com/Phionephione ↗</div></a>
          <a href={profile.website} target="_blank" rel="noreferrer"><div className="t">Website</div><div className="v">chiragbj.vercel.app ↗</div></a>
        </div>
      </Reveal>
    </div>
    <NextPage page="home" label="Home" serif="again" />
    <a className="prevlink" href="#/projects" onClick={e => { e.preventDefault(); go('projects'); }}>← Projects</a>
  </div>;
}
