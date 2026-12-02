import { faqs } from '@/content/faqs';
import Accordion from '@/components/ui/Accordion';
import Badge from '@/components/ui/Badge';

export default function FAQ() {
  return (
    <section className="container-x py-16 md:py-32" aria-labelledby="faq">
      <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] md:gap-20">
        <div className="relative md:sticky md:top-32 md:self-start">
          <p className="label mb-4">(FAQs)</p>
          <h2 id="faq" className="display text-[clamp(2.5rem,7vw,8rem)] leading-[0.9]">
            Things you
            <br />
            might ask
          </h2>
          <div className="mt-8 md:mt-14">
            <Badge rotate={-8}>
              Still
              <br />
              curious?
              <br />
              Just ask.
            </Badge>
          </div>
        </div>
        <Accordion items={faqs} compact />
      </div>
    </section>
  );
}
