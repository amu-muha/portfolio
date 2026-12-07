'use client';

import { useRef, useState } from 'react';
import { PORTFOLIO_DATA as D } from '../data/portfolio';

const wrap = 'w-full max-w-[1680px] mx-auto px-6 md:px-12 lg:px-16';
const btnA = 'inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-primary-container text-on-primary font-label-technical text-label-technical uppercase tracking-wider transition-all duration-200 hover:bg-primary hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 active:scale-95 group';
const btnB = 'inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-surface-container-low border border-outline-variant/40 text-primary font-label-technical text-label-technical uppercase tracking-wider transition-all duration-200 hover:bg-surface-container hover:border-primary/50 hover:-translate-y-0.5 hover:shadow-md active:scale-95';

function Label({ t }: { t: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-label-technical text-label-code uppercase tracking-widest text-primary font-bold">{t}</span>
      <span className="h-[1px] w-12 bg-primary/30" />
    </div>
  );
}
function Title({ t, sub }: { t: string; sub?: string }) {
  return (
    <>
      <h2 className="font-headline-lg text-headline-lg text-inverse-surface tracking-tight leading-tight mt-1">{t}</h2>
      {sub && <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-3">{sub}</p>}
    </>
  );
}

export function Hero() {
  const p = D.personal;
  return (
    <section id="home" className={`${wrap} pt-8 pb-20 lg:pt-14 lg:pb-32`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="flex items-center gap-3">
            <span className="font-label-technical text-label-technical tracking-widest uppercase text-primary font-semibold">HELLO, I&apos;M</span>
            <span className="inline-block w-8 h-[1px] bg-primary/40" />
          </div>
          <h1 className="font-headline-lg text-headline-lg lg:text-display-xl lg:leading-[1.08] text-inverse-surface tracking-tight mt-4 select-none font-bold animate-name-glow">
            {p.name}
          </h1>
          <p className="font-headline-sm md:font-headline-md text-headline-sm md:text-headline-md text-primary mt-3 font-semibold tracking-tight leading-tight">
            {p.role}
          </p>
          <div className="inline-flex items-center gap-2.5 bg-surface-container-low px-3.5 py-1.5 rounded-full mt-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-fixed-dim opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-tertiary-container" />
            </span>
            <span className="font-label-technical text-label-code text-on-surface uppercase tracking-wider font-medium">
              {p.statusText}
            </span>
          </div>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed mt-6">
            {p.bio}
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-8 pt-2">
            <a href="#projects" className={btnA}>
              <span>Explore My Work</span>
              <span className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:translate-x-1">arrow_forward</span>
            </a>
            <a href="#contact" className={btnB}>
              <span>Get In Touch</span>
            </a>
            <a href={p.cvPath} download className={btnB}>
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Download CV</span>
            </a>
          </div>
          <div className="flex flex-wrap items-start gap-x-10 gap-y-6 pt-12 mt-10 w-full">
            {[
              ['EXPERIENCE', '2 Years'],
              ['DOMAIN', 'Backend & Security'],
              ['ACADEMIA', 'Info Systems, AAU'],
              ['BASE', 'Addis Ababa, ET'],
            ].map(([k, v]) => (
              <div key={k}>
                <span className="block font-label-code text-label-code text-on-surface-variant uppercase tracking-wider">{k}</span>
                <span className="font-label-technical text-label-technical text-inverse-surface font-semibold mt-1 block whitespace-nowrap">{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 relative">
          <img
            src="/photo.jpg"
            alt="Aymen Muhammed"
            className="w-full aspect-[4/5] max-w-md mx-auto object-cover object-top rounded-2xl border border-outline-variant/40 shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}

export function About() {
  const a = D.about;
  const [tab, setTab] = useState<'story' | 'stack'>('story');
  const [expandedStory, setExpandedStory] = useState(false);
  const [activeStack, setActiveStack] = useState<string>(a.blueprint[0]?.code ?? '');

  return (
    <section id="about" className="w-full bg-surface-container-lowest py-24">
      <div className={`${wrap} space-y-6`}>
        <Label t={a.badge} />
        <Title t="More About Me" />
        <p className="font-headline-sm text-headline-sm text-primary font-medium">{a.subheadline}</p>

        {/* Interactive Tab Switcher: My Story vs What I Work With */}
        <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-surface-container-low border border-outline-variant/40">
            <button
              type="button"
              onClick={() => setTab('story')}
              className={`px-5 py-2 rounded-full font-label-technical text-label-code uppercase tracking-wider transition-all duration-200 ${
                tab === 'story'
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              My Story
            </button>
            <button
              type="button"
              onClick={() => setTab('stack')}
              className={`px-5 py-2 rounded-full font-label-technical text-label-code uppercase tracking-wider transition-all duration-200 ${
                tab === 'stack'
                  ? 'bg-primary-container text-on-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              What I Work With
            </button>
          </div>

          {tab === 'story' ? (
            <div className="space-y-4 pt-1">
              <div className="space-y-4 font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                <p>{a.journeyText[0]}</p>
                {expandedStory &&
                  a.journeyText.slice(1).map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
              </div>
              {a.journeyText.length > 1 && (
                <button
                  type="button"
                  onClick={() => setExpandedStory(!expandedStory)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-surface-container-low border border-outline-variant/40 text-primary font-label-technical text-label-code uppercase tracking-wider hover:bg-surface-container hover:border-primary/50 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                >
                  <span>{expandedStory ? 'Show Less' : 'Read Full Story'}</span>
                  <span className="material-symbols-outlined text-[18px]">
                    {expandedStory ? 'expand_less' : 'expand_more'}
                  </span>
                </button>
              )}
            </div>
          ) : (
            <div className="border-t border-b border-outline-variant/30 divide-y divide-outline-variant/20">
              {a.blueprint.map((item) => {
                const isOpen = activeStack === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setActiveStack(isOpen ? '' : item.code)}
                    className="w-full text-left py-4 group focus:outline-none"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className={`font-label-code text-label-code ${item.accent} font-bold`}>
                        {item.code}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-label-code text-xs text-on-surface-variant">{item.tags}</span>
                        <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:text-primary transition-colors">
                          {isOpen ? 'expand_less' : 'expand_more'}
                        </span>
                      </div>
                    </div>
                    <p className="font-body-sm text-body-sm text-inverse-surface font-medium mt-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </p>
                    {isOpen && (
                      <p className="font-body-sm text-on-surface-variant text-xs mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          )}

        <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {a.pillars.map((pillar) => (
            <div key={pillar.title} className="pt-4 border-t border-outline-variant/30">
              <span className={`material-symbols-outlined ${pillar.accent} text-[24px]`}>{pillar.icon}</span>
              <p className="font-headline-sm text-headline-sm text-inverse-surface font-semibold mt-2">
                {pillar.title}
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const skillMeta: Record<string, { icon: string; accent: string; hover: string; desc: string }> = {
  languages: {
    icon: 'code_blocks',
    accent: 'text-primary-container',
    hover: 'hover:text-primary-container',
    desc: 'Languages I use for backend, systems, and application work.',
  },
  backend: {
    icon: 'cloud_sync',
    accent: 'text-primary',
    hover: 'hover:text-primary',
    desc: 'Web frameworks, REST APIs, and cross-platform application tooling.',
  },
  databases: {
    icon: 'database',
    accent: 'text-tertiary',
    hover: 'hover:text-tertiary',
    desc: 'Relational databases, spatial indexing, caching, and offline storage.',
  },
  security: {
    icon: 'shield',
    accent: 'text-secondary',
    hover: 'hover:text-secondary',
    desc: 'Security tooling, intrusion detection, containers, and Linux administration.',
  },
};

export function Skills() {
  const s = D.skills;
  return (
    <section id="skills" className="w-full py-24 bg-surface">
      <div className={wrap}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div>
            <Label t={s.badge} />
            <Title t={s.title} sub={s.subtitle} />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {s.categories.map((c) => {
            const meta = skillMeta[c.id] ?? skillMeta.languages;
            return (
              <div key={c.id} className="border-t border-outline-variant/30 pt-6 flex flex-col justify-between">
                <div>
                  <div className={`w-10 h-10 flex items-center ${meta.accent} mb-3`}>
                    <span className="material-symbols-outlined text-[24px]">{meta.icon}</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-inverse-surface font-semibold">{c.label}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">{meta.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-6 font-label-code text-label-code text-inverse-surface">
                  {c.skills.map((k, idx) => (
                    <span key={k.name} className={`py-1 ${meta.hover} transition-colors`}>
                      {k.name}
                      {idx < c.skills.length - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(1);
  const total = D.projects.length;

  const scrollBySlide = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.querySelector<HTMLElement>('.project-slide');
    const step = (first ? first.offsetWidth : 680) + 32;
    track.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.querySelector<HTMLElement>('.project-slide');
    const width = first ? first.offsetWidth : 1;
    const idx = Math.min(Math.round(track.scrollLeft / width) + 1, total);
    setCurrent(idx);
  };

  return (
    <section id="projects" className="w-full py-24 bg-surface-container-lowest">
      <div className={wrap}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div>
            <Label t="PROJECTS" />
            <Title
              t="Selected Projects"
              sub="Each project includes the architecture and the trade-offs behind my decisions."
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="font-label-code text-label-code text-on-surface-variant mr-2">
              {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => scrollBySlide(-1)}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/40 text-inverse-surface hover:bg-primary hover:text-on-primary hover:border-primary hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-all duration-200"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            </button>
            <button
              type="button"
              onClick={() => scrollBySlide(1)}
              aria-label="Next project"
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant/40 text-inverse-surface hover:bg-primary hover:text-on-primary hover:border-primary hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-all duration-200"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex gap-8 overflow-x-auto scroll-smooth pb-8 snap-x snap-mandatory focus:outline-none"
          style={{ scrollbarWidth: 'none' }}
        >
          {D.projects.map((p) => (
            <article
              key={p.index}
              className="project-slide w-[92vw] sm:w-[80vw] lg:w-[680px] shrink-0 snap-start border-t border-outline-variant/30 pt-6 pb-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20 gap-3">
                  <span className="font-label-code text-sm font-bold text-primary">
                    PROJECT {p.index} · {p.category}
                  </span>
                  <span className="font-label-code text-label-code text-on-surface-variant uppercase">
                    {p.status}
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-inverse-surface tracking-tight mt-4">{p.title}</h3>
                <p className="font-label-technical text-label-technical text-primary mt-1">{p.subtitle}</p>
                {p.image && (
                  p.liveUrl ? (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${p.title} live app`}
                      className="block relative mt-4 rounded-2xl overflow-hidden border border-outline-variant/40 bg-surface-container-low group/img"
                    >
                      <img
                        src={p.image}
                        alt={`${p.title} preview`}
                        className="w-full h-56 object-cover transition-transform duration-300 group-hover/img:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface/90 backdrop-blur-md border border-outline-variant/40 font-label-code text-label-code text-inverse-surface group-hover/img:text-primary group-hover/img:border-primary/50 transition-colors">
                        <span>Live App</span>
                        <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                      </span>
                    </a>
                  ) : (
                    <div className="mt-4 rounded-2xl overflow-hidden border border-outline-variant/40 bg-surface-container-low">
                      <img
                        src={p.image}
                        alt={`${p.title} preview`}
                        className="w-full h-56 object-cover"
                      />
                    </div>
                  )
                )}
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-3">{p.summary}</p>
                <ul className="list-disc pl-5 mt-4 space-y-1.5 font-body-sm text-body-sm text-on-surface-variant">
                  {p.highlights.slice(0, 3).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-4 font-label-code text-[12px] text-inverse-surface">
                  {p.stack.map((t, idx) => (
                    <span key={t} className={idx === p.stack.length - 1 ? 'text-primary font-medium' : 'text-inverse-surface'}>
                      {t}
                      {idx < p.stack.length - 1 ? ' ·' : ''}
                    </span>
                  ))}
                </div>
                <details className="mt-6">
                  <summary className="cursor-pointer font-label-technical text-label-technical uppercase tracking-wider text-primary">
                    Architecture &amp; trade-offs
                  </summary>
                  <div className="mt-4 space-y-4 font-body-sm text-body-sm text-on-surface-variant">
                    <p>{p.architecture.deepDive}</p>
                    <ul className="space-y-1">
                      {p.architecture.nodes.map((n) => (
                        <li key={n.id}>
                          <b className="text-on-surface">{n.label}</b>: {n.role}
                        </li>
                      ))}
                    </ul>
                    {p.architecture.tradeOffs.map((t) => (
                      <div key={t.decision} className="bg-surface-container-low rounded p-4">
                        <p className="font-semibold text-on-surface">{t.decision}</p>
                        <p className="mt-1">{t.rationale}</p>
                        <p className="mt-1 italic">Trade-off: {t.compromise}</p>
                      </div>
                    ))}
                    {p.architecture.benchmarks && (
                      <div className="grid grid-cols-3 gap-3">
                        {p.architecture.benchmarks.map((b) => (
                          <div key={b.label} className="bg-surface-container-low rounded p-3">
                            <span className="block font-label-code text-label-code uppercase">{b.label}</span>
                            <span className="block font-semibold text-primary mt-1">{b.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </details>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-6">
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-technical text-label-technical uppercase tracking-wider hover:bg-primary hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 active:scale-95 transition-all duration-200"
                >
                  <span className="material-symbols-outlined text-[18px]">terminal</span>
                  View on GitHub
                </a>
                {p.projectUrl && p.projectUrl !== '#' && (
                  <a
                    href={p.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-surface-container-low border border-outline-variant/40 text-primary font-label-technical text-label-technical uppercase tracking-wider hover:bg-surface-container hover:border-primary/50 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
                  >
                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                    Architecture Docs
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const lab = D.securityLab;
  return (
    <section id="experience" className="w-full py-24 bg-surface">
      <div className={wrap}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            <Label t="EXPERIENCE & EDUCATION" />
            <Title t="Experience & Education" />
            <p className="font-body-md text-body-md text-on-surface-variant mt-4 leading-relaxed">
              My education, training, and engineering honors so far.
            </p>
            <div className="mt-8 pt-5 border-t border-outline-variant/30 space-y-2">
              <div className="font-label-code text-label-code text-primary font-bold">EXPERIENCE</div>
              <div className="font-headline-sm text-headline-sm text-inverse-surface font-semibold">2 Years</div>
              <div className="font-body-sm text-body-sm text-on-surface-variant">
                Hands-on backend engineering, APIs, databases, and security.
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-outline-variant/30 space-y-2">
              <div className="font-label-code text-label-code text-primary font-bold">FOCUS DIRECTION</div>
              <div className="font-headline-sm text-headline-sm text-inverse-surface font-semibold">Backend Development</div>
              <div className="font-body-sm text-body-sm text-on-surface-variant">
                Building APIs and databases, with a security-aware approach.
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col">
            {D.cv.timeline.map((item) => {
              const isPrimary = item.accent === 'primary';
              return (
                <div
                  key={item.institution}
                  className="relative pl-8 md:pl-10 pb-12 border-l border-outline-variant/30"
                >
                  <div
                    className={`absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full ring-4 ${
                      isPrimary ? 'bg-primary ring-primary-fixed' : 'bg-secondary ring-secondary-fixed'
                    }`}
                  />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                    <h3 className="font-headline-sm text-headline-sm text-inverse-surface font-semibold tracking-tight leading-snug">
                      {item.institution}
                    </h3>
                    <span
                      className={`font-label-code text-label-code bg-surface-container-low px-3 py-1 rounded-full font-medium inline-block w-fit ${
                        isPrimary ? 'text-primary' : 'text-secondary'
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>
                  <p
                    className={`font-body-md text-body-md font-semibold tracking-wide ${
                      isPrimary ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    {item.role}
                  </p>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-3 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-label-code text-xs px-2.5 py-1 rounded bg-surface-container-low text-on-surface-variant font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

            {D.cv.honors.map((h, idx) => (
              <div
                key={h.title}
                className={`relative pl-8 md:pl-10 border-l border-outline-variant/30 ${
                  idx < D.cv.honors.length - 1 ? 'pb-12' : ''
                }`}
              >
                <div className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-tertiary ring-4 ring-tertiary-fixed" />
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                  <h3 className="font-headline-sm text-headline-sm text-inverse-surface font-semibold tracking-tight leading-snug">
                    {h.title}
                  </h3>
                  <span className="font-label-code text-label-code text-tertiary bg-surface-container-low px-3 py-1 rounded-full font-medium inline-block w-fit">
                    {h.date} · {h.badge}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-tertiary font-semibold tracking-wide">{h.issuer}</p>
                <p className="font-body-md text-body-md text-on-surface-variant mt-3 leading-relaxed">{h.details}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-outline-variant/30">
          <h3 className="font-headline-md text-headline-md text-inverse-surface">{lab.title}</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2 max-w-3xl">{lab.subtitle}</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            {[lab.offensiveDefensive, lab.algorithmsSystems].map((g) => (
              <div key={g.title} className="border-t border-outline-variant/30 pt-6">
                <h4 className="font-label-technical text-label-technical text-primary uppercase tracking-widest font-bold">
                  {g.title}
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">{g.description}</p>
                <ul className="mt-4 space-y-3 font-body-sm text-body-sm text-on-surface-variant">
                  {g.topics.map((t) => (
                    <li key={t.label}>
                      <b className="text-on-surface">{t.label}.</b> {t.details}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CurrentlyExploring() {
  return (
    <section className="w-full bg-[#252b60] dark:bg-[#0d1330] text-[#f1efff] py-24 relative overflow-hidden">
      <div className="absolute -right-40 -top-40 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="absolute -left-40 -bottom-40 w-96 h-96 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />
      <div className={`${wrap} relative z-10`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14">
          <div>
            <span className="font-label-technical text-label-code uppercase tracking-widest text-tertiary-fixed font-bold">
              CURRENTLY LEARNING
            </span>
            <h2 className="font-headline-lg text-headline-lg text-white tracking-tight leading-tight mt-2">
              What I&apos;m Learning
            </h2>
            <p className="font-body-lg text-body-lg text-[#dfe0ff] mt-2 max-w-xl">
              Topics I&apos;m studying to grow as a backend developer.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-tertiary-fixed font-label-code text-label-code">
            <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim animate-ping" />
            <span>IN PROGRESS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {D.currentlyLearning.map((item) => (
            <div
              key={item.index}
              className={`pt-6 border-t border-white/15 ${item.hoverBorder} transition-colors`}
            >
              <div className="flex items-center justify-between">
                <span className={`material-symbols-outlined ${item.accent} text-[24px]`}>{item.icon}</span>
                <span className="font-label-code text-xs text-[#c7d0ff]">{item.index}</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-white font-semibold mt-4">{item.title}</h3>
              <p className="font-body-sm text-body-sm text-[#dfe0ff] mt-2 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6 h-6 fill-current">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-6 h-6 fill-current">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function Contact() {
  const p = D.personal;
  const input =
    'w-full px-4 py-3.5 bg-surface rounded-xl border border-outline-variant/40 text-inverse-surface font-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all';
  const socialLinks = [
    { label: 'GitHub', href: p.socials.github, external: true, icon: <GitHubIcon /> },
    { label: 'Email', href: p.socials.email, external: false, icon: <span role="img" aria-hidden="true">✉️</span> },
    { label: 'LinkedIn', href: p.socials.linkedin, external: true, icon: <LinkedInIcon /> },
    { label: 'Phone', href: p.socials.phone, external: false, icon: <span role="img" aria-hidden="true">📞</span> },
  ];
  return (
    <section id="contact" className="w-full py-24 bg-surface-container-lowest">
      <div className={`${wrap} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20`}>
        <div className="lg:col-span-5 space-y-6">
          <Label t="CONTACT" />
          <Title t={D.contact.title} sub={D.contact.pitch} />
          <div className="pt-4">
            <span className="block font-label-code text-label-code text-on-surface-variant uppercase tracking-wider mb-4">
              Connect via
            </span>
            <div className="flex items-center gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="w-14 h-14 rounded-full bg-surface-container-low border border-outline-variant/40 text-inverse-surface flex items-center justify-center text-2xl hover:border-primary hover:text-primary hover:bg-primary-fixed hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all duration-200 select-none"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Create a form at formspree.io and replace YOUR_FORM_ID */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-12 rounded-2xl">
          <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="font-label-technical text-label-technical uppercase tracking-wider text-inverse-surface font-medium block"
              >
                Your Name
              </label>
              <input id="name" name="name" required placeholder="e.g. Elena Rostova" className={input} />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="font-label-technical text-label-technical uppercase tracking-wider text-inverse-surface font-medium block"
              >
                Your Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="e.g. elena@systems.org"
                className={input}
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="subject"
                className="font-label-technical text-label-technical uppercase tracking-wider text-inverse-surface font-medium block"
              >
                Subject
              </label>
              <input id="subject" name="subject" placeholder="Backend work opportunity" className={input} />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="message"
                className="font-label-technical text-label-technical uppercase tracking-wider text-inverse-surface font-medium block"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Write your message here..."
                className={`${input} resize-y`}
              />
            </div>
            <div className="pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-primary-container text-on-primary font-label-technical text-label-technical uppercase tracking-wider transition-all duration-200 hover:bg-primary hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 active:scale-95 group"
              >
                <span>Send Message</span>
                <span className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:translate-x-1">
                  send
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const p = D.personal;
  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/30 py-16">
      <div className={wrap}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-outline-variant/20">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-on-primary font-headline-sm text-xs font-bold tracking-tight select-none">
                AM
              </div>
              <span className="font-headline-sm text-headline-sm text-on-surface">{p.fullName}</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md leading-relaxed">
              {p.headline}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-block w-2 h-2 rounded-full bg-tertiary animate-pulse" />
              <span className="font-label-technical text-label-technical text-tertiary uppercase tracking-wider">
                {p.statusText}
              </span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-label-technical text-label-technical text-on-surface uppercase tracking-wider font-semibold">
              Navigation
            </div>
            <ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
              {navLinks.map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <div className="font-label-technical text-label-technical text-on-surface uppercase tracking-wider font-semibold">
              Links
            </div>
            <div className="flex items-center gap-3">
              <a
                href={p.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="w-11 h-11 rounded-full bg-surface border border-outline-variant/40 text-inverse-surface hover:text-primary hover:border-primary hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-all duration-200"
              >
                <GitHubIcon />
              </a>
              <a
                href={p.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="w-11 h-11 rounded-full bg-surface border border-outline-variant/40 text-inverse-surface hover:text-primary hover:border-primary hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-all duration-200"
              >
                <LinkedInIcon />
              </a>
              <a
                href={p.socials.email}
                aria-label="Email"
                title="Email"
                className="w-11 h-11 rounded-full bg-surface border border-outline-variant/40 hover:border-primary hover:-translate-y-0.5 active:scale-95 flex items-center justify-center text-lg transition-all duration-200"
              >
                <span role="img" aria-hidden="true">✉️</span>
              </a>
              <a
                href={p.socials.phone}
                aria-label="Phone"
                title="Phone"
                className="w-11 h-11 rounded-full bg-surface border border-outline-variant/40 hover:border-primary hover:-translate-y-0.5 active:scale-95 flex items-center justify-center text-lg transition-all duration-200"
              >
                <span role="img" aria-hidden="true">📞</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-label-code text-label-code text-on-surface-variant">
          <p>© 2026 {p.fullName}.</p>
          <p>{p.location}</p>
        </div>
      </div>
    </footer>
  );
}
