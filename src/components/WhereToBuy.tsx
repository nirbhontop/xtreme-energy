import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';

const STOCKIST_URL = 'https://www.vhandar.com/product/xtreme-energy-drink-classic-330ml';

export function WhereToBuy() {
  return (
    <section id="where-to-buy" className="buy" aria-labelledby="buy-title">
      <div className="container buy__inner">
        <div className="buy__mast">
          <VStack gap={5}>
            <Heading level={2} id="buy-title" className="display buy__title">
              Find a can.
            </Heading>
            <Text as="p" className="buy__lede">
              Start with Xtreme Classic 330 ml, listed online by Vhandar in Nepal.
            </Text>
          </VStack>
        </div>

        <div className="stockist">
          <HStack gap={4} hAlign="between" vAlign="start" wrap="wrap" className="stockist__top">
            <VStack gap={1}>
              <Heading level={3} className="stockist__name">
                Vhandar
              </Heading>
              <p className="stockist__meta">Online stockist, Nepal</p>
            </VStack>
            <p className="stockist__sku">Xtreme Classic / 330 ml</p>
          </HStack>

          <p className="stockist__desc">
            Check the Vhandar listing for the current price and delivery options.
          </p>

          <div className="stockist__action">
            <Button
              className="btn btn--primary"
              label="Buy Classic at Vhandar"
              href={STOCKIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              variant="primary"
            />
            <p className="stockist__fine">Opens vhandar.com in a new tab.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
