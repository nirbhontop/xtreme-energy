import {useEffect, useRef} from 'react';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = heroRef.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let tx = 0;
    let ty = 0;

    const apply = () => {
      frame = 0;
      node.style.setProperty('--px', tx.toFixed(3));
      node.style.setProperty('--py', ty.toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      if (reduce.matches || event.pointerType === 'touch') return;
      const rect = node.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', onLeave);
    return () => {
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="top" className="hero" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero__field" aria-hidden="true" />
      <span className="hero__mega hero__mega--top" aria-hidden="true">
        XTREME
      </span>
      <span className="hero__mega hero__mega--charge" aria-hidden="true">
        CHARGE
      </span>

      <div className="container hero__inner">
        <VStack gap={5} className="hero__copy">
          <Heading level={1} id="hero-title" className="hero__title">
            Energizes body and mind.
          </Heading>
          <Text as="p" className="hero__lede">
            Six flavors, one 330 ml can, made in Nepal by Agro Thai Foods.
          </Text>
          <HStack gap={3} wrap="wrap" className="hero__actions">
            <Button
              className="btn btn--primary"
              label="Find a can"
              href="#where-to-buy"
              size="lg"
              variant="primary"
            />
            <Button
              className="btn btn--secondary"
              label="Meet the six"
              href="#flavors"
              size="lg"
              variant="secondary"
            />
          </HStack>
        </VStack>

        <figure className="hero__stage">
          <div className="hero__orbit" aria-hidden="true" />
          <div className="hero__bubbles" aria-hidden="true">
            <span className="hero__bubble hero__bubble--a" />
            <span className="hero__bubble hero__bubble--b" />
            <span className="hero__bubble hero__bubble--c" />
            <span className="hero__bubble hero__bubble--d" />
            <span className="hero__bubble hero__bubble--e" />
            <span className="hero__bubble hero__bubble--f" />
            <span className="hero__bubble hero__bubble--g" />
          </div>
          <img
            className="hero__flanker hero__flanker--left"
            src="/cans/can-1.webp"
            width={684}
            height={876}
            alt=""
            decoding="async"
            draggable={false}
          />
          <img
            className="hero__flanker hero__flanker--right"
            src="/cans/can-5.webp"
            width={817}
            height={1052}
            alt=""
            decoding="async"
            draggable={false}
          />
          <div className="hero__drops" aria-hidden="true">
            <span className="hero__drop hero__drop--a" />
            <span className="hero__drop hero__drop--b" />
            <span className="hero__drop hero__drop--c" />
            <span className="hero__drop hero__drop--d" />
            <span className="hero__drop hero__drop--e" />
          </div>
          <img
            className="hero__prop hero__prop--orange"
            src="/images/orange-slice.svg"
            width={240}
            height={240}
            alt=""
          />
          <img
            className="hero__prop hero__prop--ice-a"
            src="/images/ice-cube.svg"
            width={200}
            height={200}
            alt=""
          />
          <img
            className="hero__prop hero__prop--ice-b"
            src="/images/ice-cube.svg"
            width={200}
            height={200}
            alt=""
          />
          <div className="hero__plinth" aria-hidden="true" />
          <img
            className="hero__can"
            src="/cans/can-2.webp"
            width={587}
            height={934}
            alt="Xtreme Classic 330 ml can, royal blue and metallic silver with an X emblem"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="visually-hidden">
            Xtreme Classic 330 ml can on a lit plinth, with orange and ice.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
