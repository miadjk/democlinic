import { Headset, HeartHandshake, Microscope, Stethoscope } from 'lucide-react';
import Reveal from './Reveal';
import { IconCircle, Pill } from './ui';

const features = [
  { title: 'Expert Doctors', text: 'Skilled specialists across many fields.', icon: Stethoscope },
  { title: 'Modern Technology', text: 'Up-to-date tools for accurate results.', icon: Microscope },
  { title: 'Personalized Care', text: 'Treatment plans made for your needs.', icon: HeartHandshake },
  { title: '24/7 Support', text: 'Help is a call or message away.', icon: Headset },
];

export default function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="section">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.75fr] lg:gap-12">
        <Reveal>
          <Pill>Why Choose Us</Pill>
          <h2 id="why-title" className="h2 mt-4">
            Trusted Care, Lasting Wellness
          </h2>
          <p className="mt-5 max-w-[36rem] text-muted">
            We focus on what matters most: your health. With compassionate care, modern tools, and
            doctors who listen, we&apos;re here for every step of your journey.
          </p>
        </Reveal>
        <Reveal>
          <ul className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {features.map(({ title, text, icon }) => (
              <li
                key={title}
                className="border-sage px-4 odd:border-r odd:pl-0 even:pr-0 md:border-r md:px-5 md:odd:pl-5 md:even:pr-5 md:first:pl-0 md:last:border-r-0 md:last:pr-0 lg:first:pl-5"
              >
                <IconCircle icon={icon} large />
                <h3 className="mt-5 text-lg leading-snug">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
