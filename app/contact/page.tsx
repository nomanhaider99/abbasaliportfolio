import type { Metadata } from 'next';
import { site } from '@/content/site';
import MultiStepForm from '@/components/contact/MultiStepForm';
import CopyEmail from '@/components/contact/CopyEmail';
import SplitText from '@/components/ui/SplitText';

export const metadata: Metadata = {
  title: "Let's Talk",
  description: 'Start a project with Abbas Ali: logos, branding, graphics, web and app design.',
};

export default function ContactPage() {
  return (
    <section className="container-x grid gap-14 pb-24 pt-32 md:grid-cols-2 md:gap-20 md:pb-40 md:pt-44">
      <div className="md:sticky md:top-32 md:self-start">
        <h1 className="display text-huge">
          <span className="block">
            <SplitText text="LET'S" waitForPreloader onScroll={false} />
          </span>
          <span className="block">
            <SplitText text="TALK." waitForPreloader onScroll={false} delay={0.15} />
          </span>
        </h1>
        <div className="mt-10 space-y-8">
          <div>
            <p className="label mb-2 opacity-60">(Email — click to copy)</p>
            <CopyEmail email={site.email} />
          </div>
          <div>
            <p className="label mb-3 opacity-60">(Elsewhere)</p>
            <ul className="flex flex-wrap gap-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill py-2 hover:bg-blueberry hover:text-cream"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="relative rounded-[2rem] border-2 border-blueberry p-6 md:p-10">
        <MultiStepForm />
      </div>
    </section>
  );
}
