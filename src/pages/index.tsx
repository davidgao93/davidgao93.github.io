import {FC, memo} from 'react';

import Page from '../components/Layout/Page';
import About from '../components/site/About';
import CommandPalette from '../components/site/CommandPalette';
import Contact from '../components/site/Contact';
import Experience from '../components/site/Experience';
import Footer from '../components/site/Footer';
import Hero from '../components/site/Hero';
import Impact from '../components/site/Impact';
import Nav from '../components/site/Nav';
import Skills from '../components/site/Skills';
import Work from '../components/site/Work';
import {useSiteEffects} from '../hooks/useSiteEffects';

const Home: FC = memo(() => {
  useSiteEffects();
  return (
    <Page>
      <a
        className="sr-only z-50 rounded-lg bg-teal px-4 py-2 font-bold text-night focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        href="#work">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Impact />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
    </Page>
  );
});

export default Home;
