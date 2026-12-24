import { projects } from '../data/portfolio';
import { Reveal, Chips, NextPage, go } from '../components/ui';

export default function Projects() {
  return <div className="page on">
    <div className="kicker">Page 03 / 04 — Projects <span className="r">Live Builds · AI Products · 2025 — 2026</span></div>
    <div className="pagehead"><div className="row"><h1>Things I've<br /><span className="serif">built &amp; shipped</span></h1><div className="bignum">03</div></div>
      <p className="lede">Three builds, three different problems — <b>forecasting</b>, <b>job discovery</b> and <b>AI-moderated community</b>. Two are live on the web right now; click through and try them.</p></div>
    <div className="bento">
      {projects.map(p => <Reveal key={p.title} as="article" className={`card proj ${p.cls} tilt`}>
        <div><div className="no">{p.no}</div><h3>{p.title} <span className="serif">{p.serif}</span></h3>
          <p className="desc">{p.desc}</p><Chips items={p.chips} />
          <a className="live" href={p.live} target="_blank" rel="noreferrer"><span className="pulse-dot" />{p.liveLabel}</a></div>
        <dl className="rows">{p.rows.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}</dl>
      </Reveal>)}
    </div>
    <NextPage page="skills" label="Skills" serif="& contact" />
    <a className="prevlink" href="#/about" onClick={e => { e.preventDefault(); go('about'); }}>← About &amp; Experience</a>
  </div>;
}
