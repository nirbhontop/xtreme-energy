import {VStack} from '@astryxdesign/core/Layout';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {ChargeFigure} from './ChargeFigure';

export function ChargeSection() {
  return (
    <section id="charge" className="charge" aria-labelledby="charge-title">
      <div className="container charge__grid">
        <VStack gap={5} className="charge__copy">
          <Heading level={2} id="charge-title" className="display display--section">
            Watch the charge spread.
          </Heading>
          <Text as="p" className="charge__body">
            Six slots for six flavors. Choose one and the cell lifts while its neighbours rise in
            turn.
          </Text>
        </VStack>
        <ChargeFigure />
      </div>
    </section>
  );
}
