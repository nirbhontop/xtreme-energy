import {VStack} from '@astryxdesign/core/Layout';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';

export function NepalStory() {
  return (
    <section className="nepal" aria-labelledby="nepal-title">
      <div className="container nepal__inner">
        <div className="nepal__top">
          <VStack gap={5} className="nepal__lead">
            <Heading level={2} id="nepal-title" className="display display--section nepal__title">
              Made in Kathmandu.
            </Heading>
            <Text as="p" className="nepal__body">
              Xtreme Energy Drink is made in Nepal by Agro Thai Foods Pvt. Ltd. (ATF), a Kathmandu
              beverage company. A Nepali can, chilled for wherever the day goes.
            </Text>
          </VStack>

          <dl className="nepal__facts">
            <div className="nepal__fact">
              <dt>Made by</dt>
              <dd>Agro Thai Foods Pvt. Ltd. (ATF)</dd>
            </div>
            <div className="nepal__fact">
              <dt>Made in</dt>
              <dd>Kathmandu, Nepal</dd>
            </div>
          </dl>
        </div>

        <p className="nepal__word" aria-hidden="true">
          NEPAL
        </p>
      </div>
    </section>
  );
}
