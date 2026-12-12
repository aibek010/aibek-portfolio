import { useState, type FormEvent } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { runTerminalCommand } from '@/lib/terminal';

export function Terminal() {
  const { copy } = useLanguage();
  const [command, setCommand] = useState('');
  const [lines, setLines] = useState<string[]>([copy.terminal.output.help]);
  const submit = (event: FormEvent) => { event.preventDefault(); const value = command.trim(); if (!value) return; const next = runTerminalCommand(value, copy.terminal.output, copy.terminal.unknown); setLines((current) => value.toLowerCase() === 'clear' ? [] : [...current, `$ ${value}`, next]); setCommand(''); };
  return <section id="terminal" className="premium-section pt-0"><div className="premium-container"><div className="premium-card overflow-hidden"><div className="flex items-start justify-between gap-4 p-7"><div><p className="premium-kicker">{copy.terminal.label}</p><h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">{copy.terminal.title}</h2><p className="mt-3 text-sm" style={{ color: 'var(--text-soft)' }}>{copy.terminal.note}</p></div><TerminalIcon className="h-6 w-6 text-[var(--accent)]" /></div><div className="terminal mx-4 mb-4 rounded-2xl p-5"><div className="min-h-28 space-y-2 text-xs leading-relaxed">{lines.map((line, i) => <p key={`${line}-${i}`} className={line.startsWith('$') ? 'text-[#b6a0ff]' : ''}>{line}</p>)}</div><form onSubmit={submit} className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4"><span className="text-[#b6a0ff]">$</span><input value={command} onChange={(event) => setCommand(event.target.value)} aria-label={copy.terminal.placeholder} placeholder={copy.terminal.placeholder} className="min-w-0 flex-1 text-xs" /><button type="submit" className="rounded-lg bg-[#7350d3] px-3 py-2 text-xs font-bold text-white">{copy.terminal.run}</button></form></div></div></div></section>;
}
