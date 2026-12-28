import {VStack} from '@astryxdesign/core/Layout';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {SiteHeader} from './components/SiteHeader';
import {Hero} from './components/Hero';
import {Manifesto} from './components/Manifesto';
import {Lineup} from './components/Lineup';
import {Flavors} from './components/Flavors';
import {Inside} from './components/Inside';
import {NepalStory} from './components/NepalStory';
import {ChargeSection} from './components/ChargeSection';
import {Moments} from './components/Moments';
import {WhereToBuy} from './components/WhereToBuy';
import {SiteFooter} from './components/SiteFooter';

export default function App() {
  return (
    <VStack gap={0} className="site">
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <SiteHeader />
      <Layout
        height="auto"
        content={
          <LayoutContent role="main" padding={0} isScrollable={false}>
            <Hero />
            <Manifesto />
            <Lineup />
            <Flavors />
            <Inside />
            <NepalStory />
            <ChargeSection />
            <Moments />
            <WhereToBuy />
          </LayoutContent>
        }
      />
      <SiteFooter />
    </VStack>
  );
}
