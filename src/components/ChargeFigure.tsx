import {useEffect, useRef, useState, type KeyboardEvent} from 'react';
import {HStack} from '@astryxdesign/core/Layout';
import {Button} from '@astryxdesign/core/Button';
import {HL} from '../hairline/kernel.js';
import {cradleFigure} from '../hairline/cradle.js';

type FigureHandle = {set: (value: number) => void; destroy: () => void};
type TourHandle = {stop: () => void};

const [RANGE_LO, RANGE_MID, RANGE_HI] = cradleFigure.range as [number, number, number];
const CELL_POINTS: Array<[number, number]> = [
  [155, 137],
  [184, 139],
  [214, 161],
  [243, 160],
  [272, 193],
  [302, 200],
];

function valueAt(intensity: number) {
  return intensity <= 0.5
    ? RANGE_LO + (intensity / 0.5) * (RANGE_MID - RANGE_LO)
    : RANGE_MID + ((intensity - 0.5) / 0.5) * (RANGE_HI - RANGE_MID);
}

export function ChargeFigure() {
  const stageRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<FigureHandle | null>(null);
  const tourRef = useRef<TourHandle | null>(null);
  const [status, setStatus] = useState('rest');
  const [intensity, setIntensity] = useState(0.5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    HL.inject(document);
    const svg = HL.mk('svg', {viewBox: '0 0 400 320', 'aria-hidden': 'true'}, stage);
    let readText = 'rest';
    const read = {
      get textContent() {
        return readText;
      },
      set textContent(value: string) {
        readText = value == null || value === '' ? 'rest' : String(value);
        setStatus(readText);
      },
    };
    const handle = cradleFigure.mount({stage, svg, read}, valueAt(0.5)) as FigureHandle;
    handleRef.current = handle;
    return () => {
      tourRef.current?.stop();
      tourRef.current = null;
      handle.destroy();
      handleRef.current = null;
    };
  }, []);

  const pointerAt = (point: [number, number]) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const clientX = rect.left + (point[0] / 400) * rect.width;
    const clientY = rect.top + (point[1] / 320) * rect.height;
    stage.dispatchEvent(
      new PointerEvent('pointermove', {
        bubbles: true,
        pointerId: 1,
        pointerType: 'mouse',
        clientX,
        clientY,
      }),
    );
  };

  const clearPointer = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.dispatchEvent(new PointerEvent('pointerleave', {pointerType: 'mouse'}));
  };

  const onDockKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      clearPointer();
      return;
    }
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
      return;
    }
    event.preventDefault();
    const active = status.startsWith('cell ') ? Number(status.slice(5)) - 1 : -1;
    let next = active < 0 ? 0 : active;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = active < 0 ? 5 : (active + 5) % 6;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = active < 0 ? 0 : (active + 1) % 6;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = 5;
    pointerAt(CELL_POINTS[next]);
  };

  const toggleTour = () => {
    const stage = stageRef.current;
    if (!stage) return;
    if (tourRef.current) {
      tourRef.current.stop();
      tourRef.current = null;
      setIsPlaying(false);
      return;
    }
    if (reduceMotion) return;
    setIsPlaying(true);
    tourRef.current = HL.tour(stage, cradleFigure.tour);
  };

  const onSlider = (value: number) => {
    setIntensity(value);
    handleRef.current?.set(valueAt(value));
  };

  return (
    <div className="charge__card">
      <HStack hAlign="between" vAlign="center" gap={3} className="charge__bar">
        <span className="charge__label">Charge dock</span>
        <output className="charge__readout" aria-live="polite" aria-atomic="true">
          {status}
        </output>
      </HStack>

      <div
        className="charge__focus"
        role="group"
        tabIndex={0}
        aria-label="Interactive charge dock. Use the arrow keys to choose a cell and Escape to reset."
        aria-describedby="charge-hint"
        onKeyDown={onDockKeyDown}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) clearPointer();
        }}
      >
        <div
          ref={stageRef}
          className="charge__stage"
          data-kind="diagram"
          data-hairline={cradleFigure.name}
          role="img"
          aria-label={cradleFigure.means}
        />
      </div>

      <div className="charge__controls">
        <label className="charge__control" htmlFor="charge-lift">
          <span className="charge__control-label">Lift</span>
          <input
            id="charge-lift"
            className="charge__range"
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={intensity}
            onChange={(event) => onSlider(Number(event.target.value))}
          />
          <span className="charge__control-value num">{Math.round(valueAt(intensity))}</span>
        </label>
        <Button
          className="btn btn--outline charge__play"
          label={isPlaying ? 'Stop tour' : 'Play tour'}
          variant="secondary"
          size="sm"
          onClick={toggleTour}
          isDisabled={reduceMotion}
          aria-pressed={isPlaying}
          tooltip={reduceMotion ? 'Reduced motion is on' : undefined}
        />
      </div>
      <p id="charge-hint" className="charge__hint">
        Point, tap or use the arrow keys. Escape returns the dock to rest.
      </p>
    </div>
  );
}
