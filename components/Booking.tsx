import { Info, Phone } from 'lucide-react';
import BookingForm from './BookingForm';
import Reveal from './Reveal';
import { Pill } from './ui';

export default function Booking() {
  return (
    <section id="book" aria-labelledby="book-title" className="section">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <Reveal>
          <Pill>Book an Appointment</Pill>
          <h2 id="book-title" className="h2 mt-4">
            Schedule your visit in minutes
          </h2>
          <p className="mt-5 max-w-[36rem] text-muted">
            Choose your doctor and a time that works for you. Our team will confirm your appointment
            by text or call.
          </p>
          <div className="mt-8 space-y-3">
            <p className="flex items-start gap-3 rounded-card border border-sage bg-mint p-4">
              <Info size={21} className="mt-[3px] shrink-0 text-primary" aria-hidden />
              Demo form: no information is sent or saved.
            </p>
            <p className="flex items-start gap-3 rounded-card border border-sage bg-surface p-4">
              <Phone size={21} className="mt-[3px] shrink-0 text-primary" aria-hidden />
              For emergencies, go to the nearest hospital or call 911.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <BookingForm />
        </Reveal>
      </div>
    </section>
  );
}
