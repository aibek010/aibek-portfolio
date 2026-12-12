import { useCallback, useState } from 'react';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';
import { ThemeProvider } from '@/theme/ThemeContext';
import { PremiumNavbar } from '@/components/PremiumNavbar';
import { PremiumHero, PremiumBento, PremiumAbout, PremiumEducation, PremiumAchievements, PremiumFootball, PremiumSkills, PremiumSubjects, PremiumProjects, PremiumInterests, PremiumFuture, PremiumContact, PremiumPrivacy, PremiumFooter } from '@/components/PremiumSections';
import { CommandPalette } from '@/components/CommandPalette';
import { Assistant } from '@/components/Assistant';
import { Terminal } from '@/components/Terminal';
import { BackToTop } from '@/components/BackToTop';
import { ScrollReveal } from '@/components/ScrollReveal';

function Site() {
  const { t } = useLanguage();
  const [commandOpen, setCommandOpen] = useState(false);
  const openCommand = useCallback(() => setCommandOpen(true), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);
  return <div className="min-h-screen overflow-x-clip">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white">{t.meta.skipToContent}</a>
    <PremiumNavbar onOpenCommand={openCommand} />
    <main id="main"><PremiumHero /><PremiumBento /><span id="home-title" className="sr-only">{t.hero.name}</span><PremiumAbout /><PremiumEducation /><PremiumAchievements /><PremiumSkills /><PremiumSubjects /><PremiumProjects /><PremiumFootball /><span id="activities" className="sr-only" /><span id="activities-title" className="sr-only" /><PremiumInterests /><PremiumFuture /><Terminal /><PremiumContact /><PremiumPrivacy /></main>
    <PremiumFooter />
    <Assistant /><BackToTop /><ScrollReveal /><CommandPalette open={commandOpen} onClose={closeCommand} />
  </div>;
}

export default function App() { return <LanguageProvider><ThemeProvider><Site /></ThemeProvider></LanguageProvider>; }
