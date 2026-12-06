import CosmicBackground from '@/components/CosmicBackground';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Education from '@/components/Education';
import Journey from '@/components/Journey';
import Achievements from '@/components/Achievements';
import Noilence from '@/components/Noilence';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';

function Page() {
  const { lang, t } = useLanguage();
  useRevealOnScroll([lang]);

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.ui.skip}
      </a>
      <CosmicBackground />
      <Header />
      <main>
        <Hero />
        <Education />
        <Journey />
        <Achievements />
        <Noilence />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
