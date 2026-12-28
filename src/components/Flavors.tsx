import {useCallback, useEffect, useRef, useState, type CSSProperties} from 'react';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {ChevronLeftIcon, ChevronRightIcon} from './SiteIcons';
import {flavors} from '../data/flavors';

const VIEWS = 6;
const BASE_TILT = 10;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const BUBBLES = [
  {x: 8, y: 24, s: 64, tone: 'light', dur: 9.5, delay: 2.1, dx: 14, dy: -18},
  {x: 15, y: 74, s: 30, tone: 'disc', dur: 7.2, delay: 4.3, dx: -10, dy: 16},
  {x: 83, y: 19, s: 44, tone: 'disc', dur: 10.4, delay: 1.4, dx: -16, dy: 14},
  {x: 91, y: 68, s: 82, tone: 'light', dur: 11.3, delay: 5.2, dx: 12, dy: -20},
  {x: 73, y: 81, s: 26, tone: 'accent', dur: 6.8, delay: 3.1, dx: 10, dy: 12},
  {x: 26, y: 11, s: 22, tone: 'light', dur: 8.1, delay: 0.8, dx: 12, dy: -10},
  {x: 4, y: 52, s: 18, tone: 'accent', dur: 6.3, delay: 2.7, dx: 8, dy: 10},
  {x: 96, y: 43, s: 20, tone: 'disc', dur: 7.7, delay: 4.9, dx: -10, dy: -8},
  {x: 9, y: 9, s: 16, tone: 'accent', dur: 6.1, delay: 1.1, dx: 8, dy: 8},
  {x: 35, y: 88, s: 34, tone: 'light', dur: 9, delay: 5.8, dx: -12, dy: 10},
  {x: 68, y: 26, s: 58, tone: 'accent', dur: 12.2, delay: 6.4, dx: -14, dy: 18},
  {x: 30, y: 66, s: 42, tone: 'disc', dur: 9.8, delay: 0.3, dx: 12, dy: -14},
  {x: 80, y: 52, s: 30, tone: 'light', dur: 8.6, delay: 3.8, dx: -10, dy: -12},
];

export function Flavors() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const progressPathRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef(0);
  const tabsRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const reduceRef = useRef(false);
  const lastProgressRef = useRef(0);
  const bankRef = useRef(0);
  const bankFrameRef = useRef(0);
  const active = flavors[activeIndex];

  const paintRig = useCallback((p: number, bank: number) => {
    const stage = stageRef.current;
    const rig = rigRef.current;
    if (!stage || !rig) return;

    const index = Math.min(flavors.length - 1, Math.floor(p + 0.0001));
    const within = clamp(p >= VIEWS ? 1 : p - Math.floor(p), 0, 1);
    const wave = reduceRef.current ? 0 : Math.sin(Math.PI * within);
    const direction = index % 2 === 0 ? 1 : -1;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const ampX = clamp(width * 0.088, 26, 138);
    const ampY = clamp(height * 0.036, 8, 26);

    const dx = wave * direction * ampX - bank * 1.6;
    const dy = -wave * ampY;
    const tilt = BASE_TILT + wave * direction * 7 + bank * 0.85;
    const yaw = wave * direction * 22 + bank * 1.5;
    const scale = 1 + wave * 0.035;

    rig.style.setProperty('--fdx', dx.toFixed(2));
    rig.style.setProperty('--fdy', dy.toFixed(2));
    rig.style.setProperty('--frot', tilt.toFixed(2));
    rig.style.setProperty('--fry', yaw.toFixed(2));
    rig.style.setProperty('--fscale', scale.toFixed(4));
    stage.style.setProperty('--gdx', (-dx * 0.24).toFixed(2));
  }, []);

  const settleBank = useCallback(
    function step() {
      bankFrameRef.current = 0;
      if (reduceRef.current || Math.abs(bankRef.current) < 0.06) {
        bankRef.current = 0;
        paintRig(progressRef.current, 0);
        return;
      }
      bankRef.current *= 0.86;
      paintRig(progressRef.current, bankRef.current);
      bankFrameRef.current = window.requestAnimationFrame(step);
    },
    [paintRig],
  );

  const applyProgress = useCallback(
    (raw: number) => {
      const p = clamp(raw, 0, VIEWS);
      const delta = p - lastProgressRef.current;
      lastProgressRef.current = p;
      progressRef.current = p;

      const nextActive = Math.min(flavors.length - 1, Math.floor(p + 0.0001));
      if (nextActive !== activeIndexRef.current) {
        activeIndexRef.current = nextActive;
        setActiveIndex(nextActive);
      }

      if (progressPathRef.current) {
        progressPathRef.current.style.transform = `scaleX(${(p / VIEWS).toFixed(4)})`;
      }

      if (reduceRef.current) {
        bankRef.current = 0;
      } else {
        bankRef.current = clamp(bankRef.current * 0.45 + delta * 200, -10, 10);
      }

      paintRig(p, bankRef.current);

      if (!reduceRef.current && Math.abs(bankRef.current) > 0.06 && !bankFrameRef.current) {
        settleBank();
      }
    },
    [paintRig, settleBank],
  );

  useEffect(() => {
    flavors.forEach((flavor) => {
      const image = new Image();
      image.src = flavor.can;
    });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;

    let frame = 0;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - pin.offsetHeight);
      applyProgress((-rect.top / travel) * VIEWS);
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const syncMotion = () => {
      reduceRef.current = motionQuery.matches;
      requestUpdate();
    };

    window.addEventListener('scroll', requestUpdate, {passive: true});
    window.addEventListener('resize', requestUpdate);
    motionQuery.addEventListener('change', syncMotion);
    const observer = new ResizeObserver(requestUpdate);
    observer.observe(section);

    syncMotion();
    update();

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      motionQuery.removeEventListener('change', syncMotion);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      if (bankFrameRef.current) window.cancelAnimationFrame(bankFrameRef.current);
      bankFrameRef.current = 0;
      bankRef.current = 0;
    };
  }, [applyProgress]);

  useEffect(() => {
    const wrap = tabsRef.current;
    if (!wrap) return;
    const sync = () => {
      wrap.dataset.overflow = String(wrap.scrollWidth > wrap.clientWidth + 1);
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(wrap);
    window.addEventListener('resize', sync);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, []);

  useEffect(() => {
    const wrap = tabsRef.current;
    if (!wrap) return;
    const selected = wrap.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    if (!selected) return;

    const wrapRect = wrap.getBoundingClientRect();
    const rect = selected.getBoundingClientRect();
    const inset = 24;
    let nextLeft: number | null = null;

    if (rect.left < wrapRect.left + inset) {
      nextLeft = wrap.scrollLeft + (rect.left - wrapRect.left) - inset;
    } else if (rect.right > wrapRect.right - inset) {
      nextLeft = wrap.scrollLeft + (rect.right - wrapRect.right) + inset;
    }

    if (nextLeft !== null) {
      wrap.scrollTo({
        left: Math.max(0, nextLeft),
        behavior: reduceRef.current ? 'auto' : 'smooth',
      });
    }
  }, [active.id]);

  const goToFlavor = useCallback((value: string) => {
    const index = flavors.findIndex((flavor) => flavor.id === value);
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (index < 0 || !section || !pin) return;

    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(1, section.offsetHeight - pin.offsetHeight);
    window.scrollTo({
      top: top + (index / VIEWS) * travel + (index === 0 ? 0 : 1),
      behavior: reduceRef.current ? 'auto' : 'smooth',
    });
  }, []);

  return (
    <section
      id="flavors"
      ref={sectionRef}
      className="flavors"
      data-flavor={active.id}
      aria-labelledby="flavors-title"
    >
      <div className="flavor-pin" ref={pinRef} data-flavor={active.id}>
        <div className="container flavor-pin__inner">
          <header className="flavor-pin__top">
            <div className="flavor-pin__heading">
              <p className="flavor-pin__eyebrow">The lineup</p>
              <Heading level={2} id="flavors-title" className="display flavors__title">
                Six ways to go xtreme.
              </Heading>
            </div>

            <div
              className="flavor-tabs-wrap"
              ref={tabsRef}
              onKeyDownCapture={(event) => {
                const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
                if (!keys.includes(event.key)) return;
                event.preventDefault();
                event.stopPropagation();
                const current = activeIndexRef.current;
                const last = flavors.length - 1;
                const next =
                  event.key === 'Home'
                    ? 0
                    : event.key === 'End'
                      ? last
                      : event.key === 'ArrowRight'
                        ? (current + 1) % (last + 1)
                        : (current - 1 + last + 1) % (last + 1);
                goToFlavor(flavors[next].id);
                window.setTimeout(() => {
                  document.getElementById(`flavor-tab-${flavors[next].id}`)?.focus();
                }, 0);
              }}
            >
              <TabList
                className="flavor-tabs"
                role="tablist"
                aria-label="Choose a flavor"
                value={active.id}
                onChange={goToFlavor}
                size="sm"
                overflow="visible"
              >
                {flavors.map((flavor) => (
                  <Tab
                    key={flavor.id}
                    id={`flavor-tab-${flavor.id}`}
                    value={flavor.id}
                    label={flavor.name}
                    panelId="flavor-panel"
                  />
                ))}
              </TabList>
            </div>
          </header>

          <div
            id="flavor-panel"
            ref={stageRef}
            role="tabpanel"
            aria-labelledby={`flavor-tab-${active.id}`}
            tabIndex={0}
            className="flavor-stage"
          >
            <p className="flavor-stage__ghost" key={`ghost-${active.id}`} aria-hidden="true">
              {active.ghost}
            </p>
            <span className="flavor-sweep" key={`sweep-${active.id}`} aria-hidden="true" />

            <div className="flavor-bubbles" aria-hidden="true">
              {BUBBLES.map((bubble, index) => (
                <span
                  key={index}
                  className={`flavor-bubble flavor-bubble--${bubble.tone}`}
                  style={
                    {
                      '--bl': bubble.x,
                      '--bt': bubble.y,
                      '--bs': bubble.s,
                      '--bd': `${bubble.dur}s`,
                      '--bdl': `-${bubble.delay}s`,
                      '--bdx': bubble.dx,
                      '--bdy': bubble.dy,
                    } as CSSProperties
                  }
                />
              ))}
            </div>

            <button
              type="button"
              className="flavor-arrow flavor-arrow--prev"
              aria-label="Previous flavor"
              onClick={() => goToFlavor(flavors[activeIndex - 1].id)}
              disabled={activeIndex === 0}
            >
              <ChevronLeftIcon />
            </button>

            <div className="flavor-can-rig" ref={rigRef}>
              <div className="flavor-can-float">
                <img
                  key={active.id}
                  className="flavor-stage__can"
                  src={active.can}
                  width={active.width}
                  height={active.height}
                  alt={active.alt}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              </div>
              <span className="flavor-can-shadow" aria-hidden="true" />
            </div>

            <button
              type="button"
              className="flavor-arrow flavor-arrow--next"
              aria-label="Next flavor"
              onClick={() => goToFlavor(flavors[activeIndex + 1].id)}
              disabled={activeIndex === flavors.length - 1}
            >
              <ChevronRightIcon />
            </button>
          </div>

          <div className="flavor-dock">
            <div className="flavor-dock__lead" key={`dock-${active.id}`}>
              <p className="flavor-dock__step num">
                <span className="flavor-dock__now">{String(activeIndex + 1).padStart(2, '0')}</span>
                <span className="flavor-dock__of"> / 06</span>
              </p>
              <div className="flavor-dock__copy">
                <p className="flavor-dock__name">{active.name}</p>
                <p className="flavor-dock__note">{active.note}</p>
              </div>
            </div>

            <div className="flavor-dock__facts">
              <p className="flavor-dock__fact-line">
                <span>330 ml can</span>
                <span aria-hidden="true">·</span>
                <span>Same punch in every flavor</span>
              </p>
              <Link href="#inside" className="flavor-dock__link">
                See what is inside
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="flavor-pin__foot">
            <p className="flavor-pin__hint">
              <span className="flavor-pin__scroll" aria-hidden="true" />
              <span>Scroll to roll the can</span>
            </p>
            <div className="flavor-pin__progress" aria-hidden="true">
              <span className="flavor-pin__track">
                <span className="flavor-pin__fill" ref={progressPathRef} />
              </span>
              <span className="flavor-pin__count num">
                <span className="flavor-pin__count-now">{String(activeIndex + 1).padStart(2, '0')}</span> / 06
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
