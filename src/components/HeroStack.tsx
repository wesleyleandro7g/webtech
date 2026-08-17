import { useEffect, useState, useRef, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './hero-stack.css';

type SlideId = 'pdv' | 'a1' | 'hardware';

interface Slide {
  id: SlideId;
  index: string;
  label: string;
  title: string;
  lead: string;
  bullets: string[];
  accent: string;
  glow: string;
}

const SLIDES: Slide[] = [
  {
    id: 'pdv',
    index: '01',
    label: 'PDV',
    title: 'Sistema de Automação',
    lead: 'Caixa, estoque, financeiro e emissão fiscal integrada à SEFAZ.',
    bullets: ['NF-e · NFC-e · NFS-e', 'Estoque e financeiro', 'PDV fiscal'],
    accent: 'var(--color-secondary)',
    glow: 'rgba(0, 185, 213, 0.35)',
  },
  {
    id: 'a1',
    index: '02',
    label: 'A1',
    title: 'Certificado Digital A1',
    lead: 'Assinatura digital e emissão de notas com instalação assistida.',
    bullets: ['Emissão e validação', 'Instalação inclusa', 'Renovação ágil'],
    accent: 'var(--color-success)',
    glow: 'rgba(3, 173, 61, 0.35)',
  },
  {
    id: 'hardware',
    index: '03',
    label: 'Hardware',
    title: 'Consultoria e Hardware',
    lead: 'Estações e servidores sob medida para o ritmo da operação.',
    bullets: ['PCs e servidores', 'Upgrade e manutenção', 'Equipamentos PDV'],
    accent: 'var(--color-accent)',
    glow: 'rgba(108, 93, 211, 0.35)',
  },
];

const CYCLE_MS = 4200;

function MonitorIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
      <path d="M12 17v4M8 21h8" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ChipIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
    </svg>
  );
}

function SlideIcon({ id }: { id: SlideId }) {
  if (id === 'pdv') return <MonitorIcon />;
  if (id === 'a1') return <LockIcon />;
  return <ChipIcon />;
}

function PdvMock() {
  return (
    <div className="stack-mock stack-mock-pdv" aria-hidden="true">
      <div className="mock-chrome">
        <span /><span /><span />
        <em>PDV · Caixa</em>
      </div>
      <div className="mock-pdv-body">
        <div className="mock-rows">
          {[
            { sku: 'NF-e 004821', val: 'R$ 189,90' },
            { sku: 'NFC-e 1203', val: 'R$ 42,50' },
            { sku: 'Estoque SKU-88', val: '124 un' },
          ].map((row, i) => (
            <motion.div
              key={row.sku}
              className="mock-row"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 + i * 0.1, type: 'spring', stiffness: 320, damping: 24 }}
            >
              <span>{row.sku}</span>
              <strong>{row.val}</strong>
            </motion.div>
          ))}
        </div>
        <motion.div
          className="mock-total"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42 }}
        >
          <span>Total do dia</span>
          <strong>R$ 12.480</strong>
        </motion.div>
      </div>
    </div>
  );
}

function A1Mock() {
  return (
    <div className="stack-mock stack-mock-a1" aria-hidden="true">
      <motion.div
        className="mock-cert"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      >
        <div className="mock-cert-seal">
          <LockIcon />
        </div>
        <div className="mock-cert-meta">
          <span>Certificado Digital</span>
          <strong>A1 · e-CNPJ</strong>
        </div>
      </motion.div>
      <div className="mock-status-list">
        {['Validação ICP-Brasil', 'SEFAZ autorizada', 'Instalação assistida'].map((label, i) => (
          <motion.div
            key={label}
            className="mock-status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 + i * 0.12 }}
          >
            <i className="mock-status-dot" />
            {label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function HardwareMock() {
  const bars = [68, 42, 86, 55, 74];
  return (
    <div className="stack-mock stack-mock-hw" aria-hidden="true">
      <div className="mock-hw-grid">
        <motion.div
          className="mock-hw-unit"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        >
          <ChipIcon />
          <div>
            <span>Estação PDV</span>
            <strong>Ryzen · 16GB</strong>
          </div>
        </motion.div>
        <motion.div
          className="mock-hw-unit"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, type: 'spring', stiffness: 300, damping: 22 }}
        >
          <MonitorIcon />
          <div>
            <span>Servidor</span>
            <strong>Xeon · SSD NVMe</strong>
          </div>
        </motion.div>
      </div>
      <div className="mock-bars">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className="mock-bar"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: h / 100 }}
            transition={{ delay: 0.18 + i * 0.07, type: 'spring', stiffness: 260, damping: 18 }}
          />
        ))}
      </div>
    </div>
  );
}

function SlideVisual({ id }: { id: SlideId }) {
  if (id === 'pdv') return <PdvMock />;
  if (id === 'a1') return <A1Mock />;
  return <HardwareMock />;
}

export default function HeroStack() {
  const [active, setActive] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const reduceMotion = useReducedMotion();
  const pausedUntil = useRef(0);

  useEffect(() => {
    if (reduceMotion) return;

    const id = window.setInterval(() => {
      if (Date.now() < pausedUntil.current) return;
      setActive((prev) => (prev + 1) % SLIDES.length);
      setCycleKey((k) => k + 1);
    }, CYCLE_MS);

    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const slide = SLIDES[active];

  const selectSlide = (index: number) => {
    setActive(index);
    setCycleKey((k) => k + 1);
    // Pause autoplay briefly after manual selection, then resume
    pausedUntil.current = Date.now() + CYCLE_MS * 2;
  };

  return (
    <div
      className="stack-panel"
      style={{ '--stack-accent': slide.accent, '--stack-glow': slide.glow } as CSSProperties}
    >
      <div className="stack-panel-glow" />

      <div className="stack-stage">
        <motion.div
          key={slide.id}
          className="stack-slide"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="stack-slide-head">
            <span className="stack-icon" style={{ color: slide.accent, boxShadow: `0 0 24px ${slide.glow}` }}>
              <SlideIcon id={slide.id} />
            </span>
            <div>
              <span className="stack-kicker">{slide.index} — {slide.label}</span>
              <h3 className="stack-title">{slide.title}</h3>
            </div>
          </div>

          <p className="stack-lead">{slide.lead}</p>

          <SlideVisual id={slide.id} />

          <ul className="stack-bullets">
            {slide.bullets.map((b) => (
              <li key={b}>
                <i style={{ background: slide.accent }} />
                {b}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="stack-indicators" role="tablist" aria-label="Pilares do stack WebTech">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`stack-indicator${i === active ? ' is-active' : ''}`}
            onClick={() => selectSlide(i)}
          >
            <span className="stack-indicator-idx">{s.index}</span>
            <span className="stack-indicator-label">{s.label}</span>
            {i === active && !reduceMotion && (
              <motion.span
                className="stack-indicator-progress"
                key={`progress-${s.id}-${cycleKey}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: CYCLE_MS / 1000, ease: 'linear' }}
                style={{ originX: 0, background: s.accent }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
