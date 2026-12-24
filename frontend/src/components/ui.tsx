import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';

export type Page = 'home' | 'about' | 'projects' | 'skills';
export const go = (p: Page) => { location.hash = '#/' + p; };

export function Reveal({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'article' | 'section' }) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const tilt = (e: MouseEvent) => {
    if (!matchMedia('(pointer:fine)').matches) return;
    const el = ref.current!; const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty('--mx', (x / r.width * 100) + '%');
    el.style.setProperty('--my', (y / r.height * 100) + '%');
    if (el.classList.contains('tilt')) el.style.transform = `perspective(900px) rotateX(${((y / r.height) - .5) * -5}deg) rotateY(${((x / r.width) - .5) * 6}deg) translateY(-3px)`;
  };
  return <Tag ref={ref as never} onMouseMove={tilt} onMouseLeave={() => { if (ref.current) ref.current.style.transform = ''; }}
    className={`${className} reveal ${seen ? 'in' : ''}`}>{children}</Tag>;
}

export function Count({ target, prefix = '', suffix = '' }: { target: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null); const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setVal(target); return; }
      const t0 = performance.now();
      const step = (t: number) => { const k = Math.min(1, (t - t0) / 1400); setVal(Math.round(target * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, [target]);
  return <span ref={ref} className="count">{prefix}{val}{suffix}</span>;
}

export const Chips = ({ items }: { items: readonly string[] }) =>
  <div className="chips">{items.map(c => <span className="chip" key={c}>{c}</span>)}</div>;

export function NextPage({ page, label, serif }: { page: Page; label: string; serif: string }) {
  return <a className="nextpage" href={'#/' + page} onClick={e => { e.preventDefault(); go(page); }}>
    <div><div className="t">Next page</div><div className="v">{label} <span className="serif">{serif}</span></div></div>
    <span className="arrow">→</span></a>;
}
