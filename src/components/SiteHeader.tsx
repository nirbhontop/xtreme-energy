import {useEffect, useState} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {Button} from '@astryxdesign/core/Button';
import {CloseIcon, MenuIcon} from './SiteIcons';

const links = [
  {href: '#flavors', label: 'Drinks'},
  {href: '#inside', label: 'Inside'},
  {href: '#where-to-buy', label: 'Where to buy'},
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="wordmark" href="#top" label="Xtreme Energy Drink, back to top">
          <span className="wordmark__text">XTREME</span>
          <span className="wordmark__sub">Energy Drink Nepal</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </Link>
          ))}
        </nav>

        <HStack gap={2} vAlign="center" className="site-header__actions">
          <Button
            className="btn btn--primary site-header__cta"
            label="Find a can"
            href="#where-to-buy"
            size="sm"
            variant="primary"
          />
          <button
            type="button"
            className="site-header__menu-btn"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </HStack>
      </div>

      {isOpen ? (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
          <VStack gap={1} className="container mobile-menu__inner">
            {links.map((item) => (
              <Link key={item.href} href={item.href} className="mobile-menu__link" onClick={close}>
                {item.label}
              </Link>
            ))}
            <Button
              className="btn btn--primary mobile-menu__cta"
              label="Find a can"
              href="#where-to-buy"
              size="md"
              variant="primary"
              onClick={close}
            />
          </VStack>
        </nav>
      ) : null}
    </header>
  );
}
