import {VStack} from '@astryxdesign/core/Layout';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';

const proofPoints = [
  {label: 'Taurine', value: '1,000', unit: 'mg'},
  {label: 'Caffeine', value: '105', unit: 'mg'},
  {label: 'Can size', value: '330', unit: 'ml'},
];

export function Manifesto() {
  return (
    <section className="manifesto" aria-labelledby="fuel-title">
      <div className="container manifesto__inner">
        <div className="manifesto__grid">
          <VStack gap={5} className="manifesto__lead">
            <Heading level={2} id="fuel-title" className="display display--section">
              Fuel that hits fast.
            </Heading>
            <Text as="p" className="manifesto__body">
              Every flavor carries the same punch. Pick the one that matches your mood and serve it
              cold.
            </Text>
          </VStack>

          <dl className="proof" aria-label="Classic can highlights">
            {proofPoints.map((point) => (
              <div className="proof__item" key={point.label}>
                <dt className="proof__label">{point.label}</dt>
                <dd className="proof__figure">
                  <span className="proof__value num">{point.value}</span>
                  <span className="proof__unit">{point.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
