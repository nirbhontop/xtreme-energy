import {VStack} from '@astryxdesign/core/Layout';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {moments} from '../data/flavors';

export function Moments() {
  return (
    <section id="moments" className="moments" aria-labelledby="moments-title">
      <div className="container moments__inner">
        <div className="moments__head">
          <Heading level={2} id="moments-title" className="display display--section moments__title">
            For the long stretch.
          </Heading>
          <Text as="p" className="moments__lede">
            Open one when the day runs past its plan.
          </Text>
        </div>

        <ul className="moments__list">
          {moments.map((moment) => (
            <li className="moment" key={moment.id}>
              <VStack gap={3} className="moment__inner">
                <Heading level={3} className="moment__title">
                  {moment.title}
                </Heading>
                <p className="moment__line">{moment.line}</p>
              </VStack>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
