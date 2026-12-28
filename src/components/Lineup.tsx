import type {CSSProperties} from 'react';
import {flavors} from '../data/flavors';

const CLUSTER = [
  {rot: -16, dy: 6, z: 1},
  {rot: 11, dy: -10, z: 2},
  {rot: -7, dy: 14, z: 3},
  {rot: 14, dy: -6, z: 4},
  {rot: -10, dy: 10, z: 5},
  {rot: 7, dy: -14, z: 6},
];

export function Lineup() {
  return (
    <section className="lineup" aria-labelledby="lineup-title">
      <div className="lineup__bubbles" aria-hidden="true">
        <span className="lineup__bubble lineup__bubble--a" />
        <span className="lineup__bubble lineup__bubble--b" />
        <span className="lineup__bubble lineup__bubble--c" />
        <span className="lineup__bubble lineup__bubble--d" />
        <span className="lineup__bubble lineup__bubble--e" />
        <span className="lineup__bubble lineup__bubble--f" />
      </div>

      <div className="lineup__inner">
        <p className="lineup__kicker">The whole shelf</p>
        <h2 id="lineup-title" className="lineup__title">
          <span className="lineup__line">Six flavors.</span>{' '}
          <span className="lineup__line lineup__line--offset">One can.</span>
        </h2>
        <p className="lineup__note">
          <span>330 ml</span>
          <span aria-hidden="true">·</span>
          <span>Taurine, caffeine and B vitamins</span>
          <span aria-hidden="true">·</span>
          <span>Made in Nepal</span>
        </p>
      </div>

      <div className="lineup__cluster" aria-hidden="true">
        <div className="lineup__row">
          {flavors.map((flavor, index) => {
            const pose = CLUSTER[index];
            return (
              <span
                key={flavor.id}
                className="lineup__can-wrap"
                style={
                  {
                    '--rot': `${pose.rot}deg`,
                    '--dy': `${pose.dy}%`,
                    '--z': pose.z,
                    '--i': index,
                  } as CSSProperties
                }
              >
                <img
                  className="lineup__can"
                  src={flavor.can}
                  width={flavor.width}
                  height={flavor.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
