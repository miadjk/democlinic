import { CLINIC, NAV_LINKS, SERVICES } from '@/lib/site';
import { DemoButton } from './DemoDialog';
import PrivacyPolicy from './PrivacyPolicy';
import { Logo } from './ui';

const contactLink =
  'min-h-[44px] text-left underline-offset-4 hover:text-primary hover:underline lg:min-h-0';

function LinkColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-lg">{title}</h2>
      <ul className="mt-2">
        {links.map(({ href, label }) => (
          <li key={label}>
            <a
              href={href}
              className="inline-flex min-h-[44px] items-center text-muted underline-offset-4 hover:text-primary hover:underline lg:min-h-[38px]"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-surface">
      <div className="container-page pb-8 pt-12 lg:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1fr_1fr_1.4fr] lg:grid-cols-[1.6fr_0.8fr_1fr_1.5fr] lg:gap-x-10">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Logo />
            <p className="mt-3 max-w-[20rem] text-muted">
              Modern, patient-first healthcare for you and your family.
            </p>
          </div>
          <LinkColumn
            title="Quick Links"
            links={NAV_LINKS.map(({ id, label }) => ({ href: `#${id}`, label }))}
          />
          <LinkColumn
            title="Services"
            links={SERVICES.map((label) => ({ href: '#services', label }))}
          />
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-lg">Contact</h2>
            <address className="mt-3 space-y-1 not-italic lg:space-y-3 text-muted [overflow-wrap:anywhere]">
              <p>{CLINIC.address}</p>
              <p>
                <DemoButton className={contactLink}>{CLINIC.phone}</DemoButton>
              </p>
              <p>
                <DemoButton className={contactLink}>{CLINIC.email}</DemoButton>
              </p>
            </address>
          </div>
        </div>

        <p className="mt-10 border-l-4 border-primary bg-background p-4 text-muted sm:px-6">
          This website is for information only and does not replace a medical consultation. For
          emergencies, go to the nearest hospital or call 911.
        </p>

        <div className="mt-6 flex flex-col gap-2 border-t border-sage pt-6 text-muted lg:flex-row lg:items-center lg:justify-between">
          {/* A div, not a p: the dialog inside PrivacyPolicy is not valid in a paragraph. */}
          <div>
            © 2026 Cho Family Clinic (fictional) ·{' '}
            <PrivacyPolicy className="min-h-[44px] lg:min-h-0" />
          </div>
          <p>Website demo / concept · by Camille B. Atibagos</p>
        </div>
      </div>
    </footer>
  );
}
