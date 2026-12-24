import { useEffect, useRef, useState } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import type { Page } from './components/ui';

const pages: Page[] = ['home', 'about', 'projects', 'skills'];
const titles: Record<Page, string> = { home: 'Full-Stack Engineer', about: 'About & Experience', projects: 'Projects', skills: 'Skills & Contact' };
const current = (): Page => {
  const h = (location.hash || '').replace(/^#\/?/, '') as Page;
  return pages.includes(h) ? h : 'home';
};

export default function App() {
  const [page, setPage] = useState<Page>(current);
  const [clock, setClock] = useState('--:--:--');
  const [progress, setProgress] = useState(0);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onHash = () => { setPage(current()); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    addEventListener('hashchange', onHash);
    const tick = () => { try { setClock(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false })); } catch { /* noop */ } };
    tick(); const id = setInterval(tick, 1000);
    const onScroll = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setProgress(max > 0 ? h.scrollTop / max * 100 : 0); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    let raf = 0, gx = innerWidth / 2, gy = innerHeight / 3, tx = gx, ty = gy;
    const move = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; if (glow.current) glow.current.style.opacity = '1'; };
    if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      addEventListener('mousemove', move);
      const loop = () => { gx += (tx - gx) * .08; gy += (ty - gy) * .08;
        if (glow.current) glow.current.style.transform = `translate(${gx - 280}px,${gy - 280}px)`;
        raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    return () => { removeEventListener('hashchange', onHash); clearInterval(id); removeEventListener('scroll', onScroll); removeEventListener('mousemove', move); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => { document.title = `CHIRAG B J — ${titles[page]}`; }, [page]);

  return <>
    <div className="bg" aria-hidden="true" />
    <div className="orb a" aria-hidden="true" /><div className="orb b" aria-hidden="true" />
    <div className="aurora" aria-hidden="true" />
    <div id="cursorGlow" ref={glow} aria-hidden="true" />
    <div id="progress" style={{ width: progress + '%' }} aria-hidden="true" />
    <nav aria-label="Portfolio pages">
      <a className="logo" href="#/home"><span className="dot" />CHIRAG&nbsp;B&nbsp;J <em>— builds</em></a>
      <div className="navlinks">
        {pages.map((p, i) => <a key={p} href={'#/' + p} className={page === p ? 'active' : ''}>
          <span className="n">0{i + 1}</span>{p === 'skills' ? 'Skills & Contact' : p[0].toUpperCase() + p.slice(1)}</a>)}
      </div>
      <div className="clock">BENGALURU <b>{clock}</b> IST</div>
    </nav>
    <main key={page} className="page-transition">
      {page === 'home' && <Home />}{page === 'about' && <About />}
      {page === 'projects' && <Projects />}{page === 'skills' && <Skills />}
    </main>
    <footer>
      <span>© 2026 CHIRAG B J · Bengaluru, India · React · TypeScript · Python · FastAPI</span>
      <span>{pages.map(p => <span key={p}><a href={'#/' + p}>{p === 'skills' ? 'Skills & Contact' : p[0].toUpperCase() + p.slice(1)}</a>{' · '}</span>)}
        <a href="https://linkedin.com/in/chirag-bj" target="_blank" rel="noreferrer">LinkedIn</a> · <a href="https://github.com/Phionephione" target="_blank" rel="noreferrer">GitHub</a></span>
    </footer>
  </>;
}
