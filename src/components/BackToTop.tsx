import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function BackToTop() { const [visible, setVisible] = useState(false); useEffect(() => { const handler = () => setVisible(window.scrollY > 500); window.addEventListener('scroll', handler, { passive: true }); handler(); return () => window.removeEventListener('scroll', handler); }, []); if (!visible) return null; return <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="fixed bottom-5 left-5 z-50 rounded-xl border p-3 shadow-lg" style={{ background: 'var(--surface-solid)', borderColor: 'var(--line)', color: 'var(--accent)' }}><ArrowUp className="h-4 w-4" /></button>; }
