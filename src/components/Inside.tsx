import {VStack} from '@astryxdesign/core/Layout';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';

const specs = [
  {label: 'Can size', value: '330', unit: 'ml'},
  {label: 'Taurine', value: '1,000', unit: 'mg'},
  {label: 'Caffeine', value: '105', unit: 'mg'},
  {label: 'B-vitamins', value: 'B-vitamins', unit: ''},
  {label: 'Serve chilled', value: '4', unit: '°C'},
];

export function Inside() {
  return (
    <section id="inside" className="inside" aria-labelledby="inside-title">
      <div className="container inside__inner">
        <div className="inside__grid">
          <VStack gap={5} className="inside__lead">
            <Heading level={2} id="inside-title" className="display display--section inside__title">
              One formula, six flavors.
            </Heading>
            <Text as="p" className="inside__body">
              Every flavor carries the same punch. These are the numbers behind it.
            </Text>
            <p className="inside__note">The Classic formula.</p>
          </VStack>

          <div className="inside__sheet">
            <table className="spec-table">
              <caption className="visually-hidden">Classic formula at a glance</caption>
              <tbody>
                {specs.map((spec) => (
                  <tr key={spec.label}>
                    <th scope="row">{spec.label}</th>
                    <td>
                      <span className={spec.unit ? 'spec-value num' : 'spec-value spec-value--word'}>
                        {spec.value}
                      </span>
                      {spec.unit ? <span className="spec-unit">{spec.unit}</span> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <aside className="advisory" aria-label="Caffeine advisory">
              <p className="advisory__text">
                <strong>Contains caffeine.</strong> Not recommended for children, pregnant or
                breastfeeding women, or people sensitive to caffeine.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
