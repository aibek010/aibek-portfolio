import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Command, Search, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

interface CommandPaletteProps { open: boolean; onClose: () => void; }

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { copy } = useLanguage();
  const [query, setQuery] = useState('');
  const sections = useMemo(() => [['home', copy.nav.home], ['about', copy.nav.about], ['education', copy.nav.education], ['achievements', copy.nav.achievements], ['skills', copy.nav.skills], ['subjects', copy.nav.subjects], ['projects', copy.nav.projects], ['football', copy.nav.football], ['interests', copy.nav.interests], ['future', copy.nav.future], ['contact', copy.nav.contact], ['privacy', copy.nav.privacy]] as const, [copy]);
  const filtered = sections.filter(([, label]) => label.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  useEffect(() => { if (!open) return; setQuery(''); const handler = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); }; window.addEventListener('keydown', handler); return () => window.removeEventListener('keydown', handler); }, [open, onClose]);
  if (!open) return null;
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><div className="modal-panel overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="command-title"><div className="flex items-center justify-between border-b p-5" style={{ borderColor: 'var(--line)' }}><div className="flex items-center gap-3"><Command className="h-5 w-5 text-[var(--accent)]" /><h2 id="command-title" className="font-bold">{copy.search.title}</h2></div><button type="button" onClick={onClose} aria-label="Close"><X className="h-5 w-5" /></button></div><div className="flex items-center gap-2 border-b px-5 py-4" style={{ borderColor: 'var(--line)' }}><Search className="h-4 w-4" style={{ color: 'var(--text-faint)' }} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.search.placeholder} aria-label={copy.search.placeholder} className="min-w-0 flex-1 bg-transparent text-sm outline-none" /></div><div className="max-h-[55vh] overflow-auto p-3">{filtered.length ? filtered.map(([id, label]) => <a key={id} href={`#${id}`} onClick={onClose} className="command-item"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">{label.slice(0, 1)}</span><span className="flex-1 text-sm font-bold">{label}</span><ArrowRight className="h-4 w-4" /></a>) : <p className="p-5 text-sm" style={{ color: 'var(--text-soft)' }}>{copy.search.empty}</p>}</div><p className="border-t px-5 py-3 text-[11px]" style={{ borderColor: 'var(--line)', color: 'var(--text-faint)' }}>{copy.search.hint}</p></div></div>;
}
