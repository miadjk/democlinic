import { CalendarDays, Check, Info, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC, DOCTORS, WEEK } from '@/lib/site';
import { DemoButton } from './DemoDialog';
import Reveal from './Reveal';
import { buttonBase, buttonVariants, SectionHeader } from './ui';

const contactLink = 'text-left underline underline-offset-4 hover:no-underline';

export default function Booking() {
  return (
    <section id="book" aria-labelledby="book-title" className="section">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            id="book-title"
            pill="Book an Appointment"
            title="Schedule your visit in minutes"
          >
            <p>
              Check your doctor&apos;s schedule, then call, email, or visit us to secure your
              appointment.
            </p>
          </SectionHeader>
        </Reveal>

        <Reveal className="mt-8 grid border border-sage bg-surface lg:mt-10 lg:grid-cols-[1fr_340px]">
          <div className="p-5 sm:p-7 lg:p-8">
            <h3 className="flex items-center gap-2.5 text-xl">
              <CalendarDays size={22} className="shrink-0 text-primary" aria-hidden />
              Doctor schedules
            </h3>

            {/* Tablet and desktop: week at a glance */}
            <table className="mt-5 hidden w-full border-collapse text-left md:table">
              <caption className="sr-only">Days and hours each doctor is available</caption>
              <thead>
                <tr className="border-y border-sage bg-background">
                  <th scope="col" className="py-3 pl-3 font-medium">
                    Doctor
                  </th>
                  {WEEK.map((day) => (
                    <th key={day} scope="col" className="px-1 py-3 text-center font-medium">
                      {day}
                    </th>
                  ))}
                  <th scope="col" className="py-3 pl-3 font-medium">
                    Hours
                  </th>
                </tr>
              </thead>
              <tbody>
                {DOCTORS.map(({ name, specialty, workDays, schedule }) => (
                  <tr key={name} className="border-b border-sage">
                    <th scope="row" className="py-4 pl-3 pr-2 font-normal leading-snug">
                      <span className="block font-heading font-bold">{name}</span>
                      <span className="mt-0.5 block text-primary">{specialty}</span>
                    </th>
                    {WEEK.map((day) => {
                      const available = workDays.includes(day);
                      return (
                        <td key={day} className="px-1 text-center">
                          <span
                            className={`mx-auto grid h-8 w-8 place-items-center ${
                              available ? 'bg-primary text-white' : 'bg-background text-muted'
                            }`}
                          >
                            {available ? (
                              <Check size={18} strokeWidth={2.5} aria-hidden />
                            ) : (
                              <span aria-hidden>–</span>
                            )}
                            <span className="sr-only">
                              {available ? 'Available' : 'Not available'}
                            </span>
                          </span>
                        </td>
                      );
                    })}
                    <td className="py-4 pl-3 leading-snug text-muted">
                      {schedule.map(({ days, hours }) => (
                        <span key={days} className="block [&:not(:first-child)]:mt-1.5">
                          {schedule.length > 1 && (
                            <span className="font-medium text-ink">{days} </span>
                          )}
                          <span className="whitespace-nowrap">{hours}</span>
                        </span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Phones: simple list */}
            <ul className="mt-3 divide-y divide-sage md:hidden">
              {DOCTORS.map(({ name, specialty, schedule }) => (
                <li key={name} className="py-4 last:pb-0">
                  <p className="font-heading font-bold">{name}</p>
                  <p className="text-primary">{specialty}</p>
                  {schedule.map(({ days, hours }) => (
                    <p key={days} className="mt-2 w-fit bg-mint px-3 py-1.5 leading-snug">
                      <span className="font-medium">{days}</span> ·{' '}
                      <span className="whitespace-nowrap">{hours}</span>
                    </p>
                  ))}
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-start gap-3 text-muted">
              <Info size={20} className="mt-[3px] shrink-0 text-primary" aria-hidden />
              Demo only: schedules and contact details are samples.
            </p>
          </div>

          <div className="on-dark flex flex-col bg-primary p-6 text-white sm:p-8">
            <h3 className="text-xl">Secure your appointment</h3>
            <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-1">
              <li className="flex items-start gap-3">
                <Phone size={20} className="mt-[3px] shrink-0" aria-hidden />
                <DemoButton className={contactLink}>{CLINIC.phone}</DemoButton>
              </li>
              <li className="flex items-start gap-3 [overflow-wrap:anywhere]">
                <Mail size={20} className="mt-[3px] shrink-0" aria-hidden />
                <DemoButton className={contactLink}>{CLINIC.email}</DemoButton>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-[3px] shrink-0" aria-hidden />
                <a href="#contact" className={contactLink}>
                  See clinic hours and location
                </a>
              </li>
            </ul>
            <DemoButton className={`${buttonBase} ${buttonVariants.white} mt-7 w-full`}>
              <Phone size={18} aria-hidden />
              Call to Book
            </DemoButton>
            <p className="mt-6 border-t border-white/30 pt-5 lg:mt-auto">
              For emergencies, go to the nearest hospital or call 911.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
