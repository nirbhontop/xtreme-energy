import {VStack} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';

const OFFICIAL_URL = 'https://www.xtreme-energy-drink.com/';
const GITHUB_URL = 'https://github.com/nirbhontop';
const EMAIL_URL = 'mailto:nirbhayashiwakoti19@gmail.com';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <VStack gap={3} className="site-footer__brand">
            <p className="site-footer__wordmark">XTREME</p>
            <Text as="p" className="site-footer__line">
              Energizes body and mind.
            </Text>
          </VStack>

          <nav className="site-footer__nav" aria-label="Footer">
            <p className="site-footer__heading">Explore</p>
            <VStack gap={1}>
              <Link href="#flavors" className="footer-link">
                Drinks
              </Link>
              <Link href="#inside" className="footer-link">
                Inside
              </Link>
              <Link href="#charge" className="footer-link">
                Charge
              </Link>
              <Link href="#where-to-buy" className="footer-link">
                Where to buy
              </Link>
            </VStack>
          </nav>

          <VStack gap={2} className="site-footer__maker">
            <p className="site-footer__heading">Manufacturer</p>
            <Text as="p" className="site-footer__maker-name">
              Agro Thai Foods Pvt. Ltd. (ATF)
            </Text>
            <Text as="p" className="site-footer__maker-place">
              Kathmandu, Nepal
            </Text>
            <Link href={OFFICIAL_URL} isExternalLink className="footer-link footer-link--external">
              Official Xtreme site
            </Link>
          </VStack>
        </div>

        <div className="site-footer__advisory" role="note" aria-label="Caffeine advisory">
          <p>
            <strong>Contains caffeine.</strong> Not recommended for children, pregnant or
            breastfeeding women, or people sensitive to caffeine.
          </p>
        </div>

        <div className="site-footer__base">
          <div className="site-footer__meta">
            <Text as="p" className="site-footer__copy">
              Unofficial concept website — not the official Xtreme Energy Drink site. Not
              affiliated with or endorsed by Agro Thai Foods Pvt. Ltd. Can artwork and brand
              names belong to their respective owners.
            </Text>
            <Text as="p" className="site-footer__copy">
              © 2026 Nirbhaya Shiwakoti. Made in Nepal.
            </Text>
          </div>
          <div className="site-footer__contact" aria-label="Developer contact">
            <Link href={GITHUB_URL} isExternalLink className="footer-link footer-link--external">
              GitHub
            </Link>
            <Link href={EMAIL_URL} className="footer-link">
              Email
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
