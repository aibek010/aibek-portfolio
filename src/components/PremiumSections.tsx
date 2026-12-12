import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, Briefcase, Check, CircleDot, Code2, Dumbbell, Flag, GraduationCap, HeartPulse, Info, Instagram, Send, ShieldCheck, Sparkles, Target, Trophy, UserRound, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Reveal } from './Section';

function PSection({ id, label, title, intro, children }: { id: string; label: string; title: string; intro?: string; children: ReactNode }) {
  return <section id={id} aria-labelledby={`${id}-title`} className="premium-section">
    <div className="premium-container">
      <Reveal><p className="premium-kicker">{label}</p><h2 id={`${id}-title`} className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>{intro && <p className="mt-5 max-w-2xl text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{intro}</p>}</Reveal>
      <div className="mt-10">{children}</div>
    </div>
  </section>;
}

export function PremiumHero() {
  const { t, copy } = useLanguage();
  return <section id="home" aria-labelledby="hero-name" className="premium-hero">
    <div aria-hidden="true" className="premium-grid absolute inset-0" /><div aria-hidden="true" className="hero-orb one" /><div aria-hidden="true" className="hero-orb two" /><div aria-hidden="true" className="hero-landscape"><svg viewBox="0 0 1440 360" preserveAspectRatio="none"><defs><linearGradient id="mountain-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c4bedc" stopOpacity=".55" /><stop offset="1" stopColor="#f5f4fb" stopOpacity=".08" /></linearGradient><linearGradient id="stone-fill" x1="0" x2="1"><stop stopColor="#aaa7bd" stopOpacity=".24" /><stop offset="1" stopColor="#73688f" stopOpacity=".18" /></linearGradient></defs><path d="M0 302 120 245 187 275 286 150 350 228 432 198 520 258 606 130 678 229 760 184 853 264 955 110 1053 224 1142 164 1260 253 1365 182 1440 226V360H0Z" fill="url(#mountain-fill)" /><path d="M0 322 95 288 148 302 208 267 260 292 320 280 372 304 425 276 470 307 540 288 610 310 666 277 730 309 790 284 860 316 918 292 1000 310 1065 281 1125 313 1188 292 1254 312 1330 280 1440 310V360H0Z" fill="#e9e8f0" fillOpacity=".7" /><g fill="url(#stone-fill)"><path d="M1080 352V206h22v-16h18v16h18v-29h16v29h18v-41h18v41h18v-21h18v21h18v-63h18v63h18v-14h18v14h18v-34h18v34h21v172Z" /><path d="M1088 205h233l-17-17h-202Z" /></g><g stroke="#8b7cae" strokeOpacity=".24" strokeWidth="2"><path d="M1105 226v108M1140 226v108M1175 226v108M1210 226v108M1245 226v108M1280 226v108" /></g></svg></div>
    <div className="premium-container relative z-10 grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
      <div><Reveal><p className="premium-kicker">{copy.hero.eyebrow}</p><h1 id="hero-name" className="mt-5 max-w-3xl text-5xl font-extrabold tracking-[-.06em] sm:text-7xl">{t.hero.name}</h1><p className="premium-gradient mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">{copy.hero.role}</p><p className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-soft)' }}>{copy.hero.body}</p><p className="mt-5 font-display text-sm font-bold tracking-[.12em]" style={{ color: 'var(--accent)' }}>{copy.hero.slogan}</p></Reveal>
        <Reveal delay={120}><div className="mt-9 flex flex-wrap gap-3"><a href="#about" className="premium-button primary">{copy.hero.explore}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a><a href="#projects" className="premium-button secondary">{copy.hero.projects}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a></div></Reveal>
        <Reveal delay={220}><div className="mt-7 flex max-w-2xl flex-wrap gap-2"><HeroHighlight icon={<GraduationCap />} title={copy.hero.academic} /><HeroHighlight icon={<Trophy />} title={copy.hero.sports} /><HeroHighlight icon={<Code2 />} title={copy.hero.tech} /><HeroHighlight icon={<ShieldCheck />} title={copy.hero.grant} /></div></Reveal>
      </div>
      <Reveal delay={140} className="flex justify-center lg:justify-end"><div className="float-highlight"><div className="monogram" role="img" aria-label="AD monogram"><span>{t.hero.initials}</span></div></div></Reveal>
    </div>
    <a href="#about" className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-xs font-bold tracking-[.2em]" style={{ color: 'var(--text-faint)' }}>{t.hero.scroll}</a>
  </section>;
}

function HeroHighlight({ icon, title }: { icon: ReactNode; title: string }) { return <div className="premium-surface flex min-w-[132px] items-center gap-2 rounded-xl px-3 py-2"><div className="text-[var(--accent)] [&>svg]:h-4 [&>svg]:w-4">{icon}</div><p className="text-[10px] font-bold leading-tight" style={{ color: 'var(--text-soft)' }}>{title}</p></div>; }

export function PremiumBento() {
  const { copy } = useLanguage();
  const cards = [
    { href: '#about', title: copy.nav.about, detail: copy.about.qualitiesTitle, icon: <UserRound />, dark: true },
    { href: '#education', title: copy.nav.education, detail: copy.education.grant, icon: <GraduationCap /> },
    { href: '#projects', title: copy.nav.projects, detail: copy.projects.overview, icon: <Code2 /> },
    { href: '#skills', title: copy.nav.skills, detail: copy.skills.note, icon: <BrainCircuit /> },
    { href: '#football', title: copy.nav.football, detail: copy.football.intro, icon: <CircleDot />, dark: true },
    { href: '#future', title: copy.nav.future, detail: copy.future.items[0].detail, icon: <Flag /> },
  ];
  return <div className="bento-wrap"><div className="premium-container"><div className="bento-grid">{cards.map((card) => <a key={card.href} href={card.href} className={`bento-card ${card.dark ? 'dark' : ''}`}><span className="bento-icon">{card.icon}</span><h3>{card.title}</h3><p>{card.detail}</p><span className="bento-art" aria-hidden="true" /></a>)}</div></div></div>;
}

export function PremiumAbout() {
  const { copy } = useLanguage();
  return <PSection id="about" label={copy.about.label} title={copy.about.title} intro={copy.about.body}><div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]"><Reveal><div className="premium-card h-full p-7 sm:p-9"><div className="mb-8 flex items-center gap-3"><div className="skill-icon"><UserRound className="h-6 w-6" /></div><div><p className="mini-label">Aibek Doskeyev</p><p className="mt-1 text-sm font-bold" style={{ color: 'var(--text-soft)' }}>Information Systems · KBTU</p></div></div><p className="text-lg font-semibold leading-relaxed">{copy.about.body}</p></div></Reveal><Reveal delay={100}><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1"><div className="premium-card p-6"><p className="mini-label">{copy.about.qualitiesTitle}</p><ul className="mt-4 flex flex-wrap gap-2">{copy.about.qualities.map((quality) => <li key={quality} className="premium-chip"><Sparkles className="h-3 w-3" />{quality}</li>)}</ul></div><div className="premium-card p-6"><p className="mini-label">Interests</p><p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{copy.about.interestNote}</p></div></div></Reveal></div></PSection>;
}

export function PremiumEducation() {
  const { copy } = useLanguage();
  return <PSection id="education" label={copy.education.label} title={copy.education.title}><div className="grid gap-10 lg:grid-cols-[1fr_.7fr]"><Reveal><div className="timeline">{copy.education.timeline.map((item) => <article key={item.year} className="timeline-item"><p className="mini-label">{item.year}</p><h3 className="mt-2 text-xl font-bold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{item.detail}</p></article>)}</div></Reveal><Reveal delay={100}><div className="space-y-5"><div className="premium-card p-7"><div className="flex items-center gap-3"><div className="skill-icon"><GraduationCap className="h-6 w-6" /></div><div><h3 className="font-bold">KBTU</h3><p className="text-xs" style={{ color: 'var(--text-soft)' }}>Information Systems</p></div></div><p className="mt-6 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{copy.education.grant}</p></div><div className="premium-card p-7"><p className="text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{copy.education.additional}</p><div className="mt-5 flex items-start gap-2 text-xs" style={{ color: 'var(--text-faint)' }}><Info className="mt-0.5 h-4 w-4 shrink-0" />{copy.education.subjectNote}</div></div></div></Reveal></div></PSection>;
}

export function PremiumAchievements() {
  const { copy } = useLanguage();
  const [filter, setFilter] = useState(copy.achievements.filterAll);
  const filterMap: Record<string, string> = { [copy.achievements.filters[0]]: 'Academic', [copy.achievements.filters[1]]: 'Football', [copy.achievements.filters[2]]: 'Technical' };
  const visible = filter === copy.achievements.filterAll ? copy.achievements.items : copy.achievements.items.filter((item) => item.category === filterMap[filter]);
  return <PSection id="achievements" label={copy.achievements.label} title={copy.achievements.title}><Reveal><div className="stat-strip mb-8">{copy.achievements.counters.map((counter) => <div key={counter.label}><p className="premium-gradient text-3xl font-extrabold">{counter.value}</p><p className="mt-1 text-xs font-bold" style={{ color: 'var(--text-soft)' }}>{counter.label}</p></div>)}</div></Reveal><Reveal delay={80}><div className="mb-6 flex flex-wrap gap-2"><button className={`filter-button ${filter === copy.achievements.filterAll ? 'active' : ''}`} onClick={() => setFilter(copy.achievements.filterAll)}>{copy.achievements.filterAll}</button>{copy.achievements.filters.map((item) => <button key={item} className={`filter-button ${filter === item ? 'active' : ''}`} onClick={() => setFilter(item)}>{item}</button>)}</div></Reveal><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{visible.map((item, index) => <Reveal key={item.title} delay={(index % 3) * 60}><article className="premium-card flex min-h-40 flex-col justify-between p-6"><div className="flex items-start justify-between gap-3"><div className="skill-icon"><Trophy className="h-5 w-5" /></div><span className="mini-label">{item.category}</span></div><div className="mt-6"><h3 className="text-sm font-extrabold leading-snug">{item.title}</h3><p className="mt-2 text-xs" style={{ color: 'var(--text-soft)' }}>{item.detail}</p></div></article></Reveal>)}</div></PSection>;
}

export function PremiumFootball() {
  const { copy } = useLanguage();
  return <PSection id="football" label={copy.football.label} title={copy.football.title} intro={copy.football.intro}><div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><Reveal><div className="premium-card overflow-hidden"><div className="relative min-h-72 overflow-hidden bg-gradient-to-br from-[#171525] via-[#312b58] to-[#9a8bd6] p-7 text-white"><div className="absolute -right-12 -top-14 h-56 w-56 rounded-full border border-white/30" /><div className="absolute -right-20 top-2 h-56 w-56 rounded-full border border-white/20" /><CircleDot className="absolute bottom-8 right-16 h-20 w-20 text-white/40" aria-hidden="true" /><p className="relative mini-label text-white/60">7 → 17</p><h3 className="relative mt-3 max-w-xs text-3xl font-extrabold">{copy.football.lessonsTitle}</h3><div className="relative mt-8 flex flex-wrap gap-2">{copy.football.lessons.map((lesson) => <span key={lesson} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">{lesson}</span>)}</div></div><p className="p-6 text-xs leading-relaxed" style={{ color: 'var(--text-soft)' }}>{copy.football.clubNote}</p></div></Reveal><Reveal delay={100}><div className="timeline">{copy.football.timeline.map((item) => <article key={item.year} className="timeline-item"><p className="mini-label">{item.year}</p><h3 className="mt-2 text-xl font-bold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{item.detail}</p></article>)}</div></Reveal></div></PSection>;
}

export function PremiumSkills() {
  const { copy } = useLanguage();
  return <PSection id="skills" label={copy.skills.label} title={copy.skills.title} intro={copy.skills.note}><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{copy.skills.items.map((item, i) => <Reveal key={item.name} delay={i * 70}><article className="premium-card h-full p-6"><div className="skill-icon">{item.name === 'JavaScript' ? 'JS' : item.name === 'Python' ? 'Py' : item.name === 'React' ? '⚛' : item.name === 'C++' ? 'C+' : 'Jv'}</div><h3 className="mt-5 font-bold">{item.name}</h3><p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-soft)' }}>{item.detail}</p></article></Reveal>)}</div></PSection>;
}

export function PremiumSubjects() {
  const { copy } = useLanguage();
  return <PSection id="subjects" label={copy.subjects.label} title={copy.subjects.title} intro={copy.subjects.note}><div className="grid gap-5 md:grid-cols-2"><Reveal><div className="premium-card p-7"><div className="flex items-center gap-3"><div className="skill-icon"><BookOpen className="h-5 w-5" /></div><h3 className="font-bold">{copy.subjects.yearOne}</h3></div><div className="mt-7 h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]"><div className="h-full w-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--sky)]" /></div><p className="mt-4 text-sm" style={{ color: 'var(--text-soft)' }}>{copy.subjects.future}</p></div></Reveal><Reveal delay={100}><div className="premium-card p-7"><div className="flex items-center gap-3"><div className="skill-icon"><LayersIcon /></div><h3 className="font-bold">{copy.subjects.yearTwo}</h3></div><div className="mt-7 h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]"><div className="h-full w-full rounded-full bg-gradient-to-r from-[var(--sky)] to-[var(--accent)]" /></div><p className="mt-4 text-sm" style={{ color: 'var(--text-soft)' }}>{copy.subjects.future}</p></div></Reveal></div></PSection>;
}
function LayersIcon() { return <span aria-hidden="true" className="text-lg">◈</span>; }

export function PremiumProjects() {
  const { copy } = useLanguage();
  const [open, setOpen] = useState(false);
  return <PSection id="projects" label={copy.projects.label} title={copy.projects.title}><Reveal><article className="premium-card grid gap-8 p-5 sm:p-7 lg:grid-cols-[.85fr_1.15fr] lg:p-8"><div className="illustration flex items-end p-5"><div className="relative z-10 max-w-xs rounded-xl border border-white/20 bg-black/20 p-4 text-white backdrop-blur-md"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/70">Smart Campus</p><p className="mt-2 text-lg font-extrabold">Room availability</p><div className="mt-3 h-1.5 w-24 rounded-full bg-white/50" /></div></div><div className="flex flex-col justify-center"><p className="mini-label">Academic project</p><h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">Smart Campus Room Availability Checker</h3><p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{copy.projects.overview}</p><div className="mt-5 flex flex-wrap gap-2">{copy.projects.stack.map((tag) => <span key={tag} className="premium-chip">{tag}</span>)}</div><button type="button" onClick={() => setOpen(true)} className="premium-button secondary mt-7 w-fit">{copy.projects.expand}<ArrowUpRight className="h-4 w-4" /></button></div></article></Reveal>{open && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><div className="modal-panel p-7" role="dialog" aria-modal="true" aria-labelledby="project-modal-title"><div className="flex items-start justify-between gap-4"><div><p className="premium-kicker">{copy.projects.label}</p><h3 id="project-modal-title" className="mt-2 text-2xl font-extrabold">Smart Campus Room Availability Checker</h3></div><button type="button" onClick={() => setOpen(false)} aria-label={copy.projects.close} className="rounded-full p-2 hover:bg-[var(--surface-muted)]"><X className="h-5 w-5" /></button></div><p className="mt-6 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{copy.projects.purpose}</p><h4 className="mt-7 font-bold">{copy.projects.featuresTitle}</h4><ul className="mt-4 grid gap-3 sm:grid-cols-2">{copy.projects.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-soft)' }}><Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />{feature}</li>)}</ul><div className="mt-7 rounded-2xl border border-dashed border-[var(--line-strong)] p-5 text-xs" style={{ color: 'var(--text-faint)' }}>{copy.projects.illustrative}<br />{copy.projects.details}</div><button type="button" onClick={() => setOpen(false)} className="premium-button primary mt-7">{copy.projects.close}</button></div></div>}</PSection>;
}

export function PremiumInterests() {
  const { copy } = useLanguage();
  const icons = [<Target />, <Briefcase />, <Dumbbell />, <HeartPulse />];
  return <PSection id="interests" label={copy.interests.label} title={copy.interests.title}><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{copy.interests.cards.map((card, i) => <Reveal key={card.name} delay={i * 70}><article className="premium-card h-full p-6"><div className="skill-icon">{icons[i]}</div><h3 className="mt-6 text-lg font-bold">{card.name}</h3><p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{card.detail}</p></article></Reveal>)}</div></PSection>;
}

export function PremiumFuture() {
  const { copy } = useLanguage();
  return <PSection id="future" label={copy.future.label} title={copy.future.title}><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{copy.future.items.map((item, i) => <Reveal key={item.title} delay={(i % 3) * 70}><article className="premium-card h-full p-6"><span className="mini-label">0{i + 1}</span><h3 className="mt-5 text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{item.detail}</p></article></Reveal>)}</div></PSection>;
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xoewqpnd';
type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export function PremiumContact() {
  const { t } = useLanguage();
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const lastSubmitRef = useRef(0);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'loading') return;

    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = t.contact.errorRequired;
    if (!values.email.trim()) next.email = t.contact.errorRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = t.contact.errorEmail;
    if (!values.message.trim()) next.message = t.contact.errorRequired;
    setErrors(next);
    setServerMessage('');
    if (Object.keys(next).length > 0) {
      setStatus('idle');
      return;
    }
    if (honeypot.trim() || Date.now() - lastSubmitRef.current < 3000) {
      setStatus('error');
      setServerMessage(t.contact.spam);
      return;
    }

    lastSubmitRef.current = Date.now();
    setStatus('loading');
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(), message: values.message.trim(), _gotcha: honeypot }),
      });
      if (!response.ok) throw new Error('Formspree request failed');
      setValues({ name: '', email: '', message: '' });
      setHoneypot('');
      setStatus('success');
      setServerMessage(t.contact.success);
    } catch {
      setStatus('error');
      setServerMessage(t.contact.submitError);
    }
  };

  const update = (field: keyof typeof values) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setStatus('idle');
    setServerMessage('');
  };

  return <PSection id="contact" label={t.contact.label} title={t.contact.title}><div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]"><Reveal><form onSubmit={submit} noValidate aria-busy={status === 'loading'} className="premium-card p-7"><h3 className="text-lg font-bold">{t.contact.formTitle}</h3><p className="mt-2 text-xs" style={{ color: 'var(--text-faint)' }}>{t.contact.formNote}</p><div className="mt-6 space-y-4">{(['name', 'email', 'message'] as const).map((field) => { const label = t.contact[field]; const id = `contact-${field}`; const labelText = field === 'name' ? t.contact.nameLabel : field === 'email' ? t.contact.emailLabel : t.contact.messageLabel; return <div key={field}><label htmlFor={id} className="mb-1.5 block text-sm font-bold">{label} <span className="text-xs font-normal" style={{ color: 'var(--text-faint)' }}>({t.contact.required})</span></label>{field === 'message' ? <textarea id={id} name={field} rows={4} value={values[field]} onChange={update(field)} placeholder={t.contact.messagePlaceholder} aria-label={labelText} aria-invalid={!!errors[field]} className="w-full resize-y rounded-xl border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]" style={{ borderColor: errors[field] ? '#dc5c65' : 'var(--line)' }} /> : <input id={id} name={field} type={field === 'email' ? 'email' : 'text'} value={values[field]} onChange={update(field)} placeholder={field === 'name' ? t.contact.namePlaceholder : t.contact.emailPlaceholder} aria-label={labelText} aria-invalid={!!errors[field]} className="w-full rounded-xl border bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent)]" style={{ borderColor: errors[field] ? '#dc5c65' : 'var(--line)' }} />}{errors[field] && <p role="alert" className="mt-1.5 text-xs text-red-500">{errors[field]}</p>}</div>; })}<div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="contact-company">{t.contact.honeypotLabel}</label><input id="contact-company" name="_gotcha" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} /></div><button type="submit" disabled={status === 'loading'} className="premium-button primary disabled:cursor-wait disabled:opacity-70">{status === 'loading' ? t.contact.loading : t.contact.send}<ArrowRight className="h-4 w-4" /></button>{serverMessage && <p role={status === 'success' ? 'status' : 'alert'} className={`rounded-xl border p-3 text-xs ${status === 'success' ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-700 dark:text-emerald-300' : 'border-red-400/30 bg-red-400/10 text-red-600 dark:text-red-300'}`}>{serverMessage}</p>}</div></form></Reveal><Reveal delay={100}><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"><SocialCard href="https://www.instagram.com/aibekdoskeev1/" label={t.contact.instagramLabel} handle="@aibekdoskeev1" description={t.contact.instagramDescription} icon={<Instagram className="h-5 w-5" />} /><SocialCard href="https://t.me/aineed_d6" label={t.contact.telegramLabel} handle="@aineed_d6" description={t.contact.telegramDescription} icon={<Send className="h-5 w-5" />} /></div></Reveal></div></PSection>;
}
function SocialCard({ href, label, handle, description, icon }: { href: string; label: string; handle: string; description: string; icon: ReactNode }) { return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${handle}`} className="premium-card flex items-center gap-4 p-5"><div className="skill-icon">{icon}</div><div className="min-w-0 flex-1"><p className="text-sm font-extrabold">{label}</p><p className="mt-0.5 text-xs font-semibold text-[var(--accent)]">{handle}</p><p className="mt-1 text-xs" style={{ color: 'var(--text-soft)' }}>{description}</p></div><ArrowUpRight className="h-4 w-4 shrink-0" style={{ color: 'var(--text-faint)' }} /></a>;
}

export function PremiumPrivacy() {
  const { copy } = useLanguage();
  return <PSection id="privacy" label={copy.privacy.label} title={copy.privacy.title} intro={copy.privacy.body}><div className="grid gap-4 md:grid-cols-3">{copy.privacy.points.map((point, i) => <Reveal key={point} delay={i * 80}><div className="premium-card h-full p-6"><ShieldCheck className="h-6 w-6 text-[var(--accent)]" /><p className="mt-5 text-sm leading-relaxed" style={{ color: 'var(--text-soft)' }}>{point}</p></div></Reveal>)}</div></PSection>;
}

export function PremiumFooter() {
  const { copy, t } = useLanguage();
  return <footer className="border-t" style={{ borderColor: 'var(--line)' }}><div className="premium-container flex flex-col items-center justify-between gap-4 px-5 py-10 text-center sm:flex-row sm:px-8 sm:text-left"><div><p className="font-display text-sm font-extrabold">{t.hero.name}</p><p className="mt-1 text-xs" style={{ color: 'var(--text-faint)' }}>{copy.footer.line}</p></div><p className="text-xs" style={{ color: 'var(--text-faint)' }}>{copy.footer.built}</p></div></footer>;
}
