import { Headset, HeartHandshake, Microscope, Stethoscope } from 'lucide-react';
import Reveal from './Reveal';
import { IconCircle, SectionHeader } from './ui';

const features = [
  { title: 'Expert Doctors', text: 'Skilled specialists across many fields.', icon: Stethoscope },
  { title: 'Modern Technology', text: 'Up-to-date tools for accurate results.', icon: Microscope },
  { title: 'Personalized Care', text: 'Treatment plans made for your needs.', icon: HeartHandshake },
  { title: 'Friendly Support', text: 'Help is a call or message away.', icon: Headset },
];

export default function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="section border-t border-sage bg-surface">
      <div className="container-page">
        <Reveal>
          <SectionHeader id="why-title" pill="Why Choose Us" title="Trusted Care, Lasting Wellness">
            <p>
              We focus on what matters most: your health. With compassionate care, modern tools, and
              doctors who listen, we&apos;re here for every step of your journey.
            </p>
          </SectionHeader>
        </Reveal>
        <Reveal className="mt-8 lg:mt-10">
          {/* One box split by 1px lines: the gaps show the sage background. */}
          <ul className="grid grid-cols-2 gap-px border border-sage bg-sage lg:grid-cols-4">
            {features.map(({ title, text, icon }) => (
              <li key={title} className="bg-surface p-4 sm:p-6 lg:p-7">
                <IconCircle icon={icon} />
                <h3 className="mt-5 text-lg leading-snug">{title}</h3>
                <p className="mt-2 leading-normal text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
