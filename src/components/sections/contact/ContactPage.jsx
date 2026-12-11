import React, { useEffect } from 'react';
import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import ConsultationForm from '../../common/ConsultationForm';
import ProblemsSection from '../home/ProblemsSection';

const CARE_CHANNELS = [
  { title: 'Call our care desk', value: '+91 98765 43210', href: 'tel:+919876543210', Icon: Phone },
  { title: 'Email support', value: 'hello@nuwa-clinic.com', href: 'mailto:hello@nuwa-clinic.com', Icon: Mail },
  { title: 'WhatsApp', value: '+91 98765 43210', href: 'https://wa.me/919876543210', Icon: MessageCircle },
];

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Us | Nuwa Clinic';
  }, []);

  return (
    <>
      <section className="nuwa-contact" aria-labelledby="nuwa-contact-heading">
      <div className="nuwa-contact-layout">
        <header className="nuwa-contact-header">
          <span className="nuwa-consultation-pill">Contact</span>
          <h1 id="nuwa-contact-heading">
            Speak with our
            <br />
            clinic{' '}
            <span className="nuwa-consultation-accent">
              team
              <svg className="nuwa-doctors-underline" viewBox="0 0 100 12" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path className="nuwa-doctors-underline-path" d="M2 9C25 3 75 3 98 9" pathLength="100" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>.
          </h1>
          <p>Call, email or message us on WhatsApp for help with consultations, treatment enquiries and clinic visits.</p>
        </header>

        <ul className="nuwa-contact-channels" role="list" aria-label="Contact options and clinic hours" tabIndex={0}>
          {CARE_CHANNELS.map(({ title, value, href, Icon }) => (
            <li key={title}>
              <a className="nuwa-contact-channel" href={href}>
                <span className="nuwa-contact-icon" aria-hidden="true"><Icon size={19} strokeWidth={1.8} /></span>
                <div>
                  <h2>{title}</h2>
                  <span>{value}</span>
                </div>
                <ArrowUpRight className="nuwa-contact-arrow" size={17} aria-hidden="true" />
              </a>
            </li>
          ))}

          <li>
            <section className="nuwa-contact-clinic" aria-labelledby="nuwa-contact-milan">
              <span className="nuwa-contact-icon" aria-hidden="true"><MapPin size={19} strokeWidth={1.8} /></span>
              <div>
                <h3 id="nuwa-contact-milan">Milan Clinic</h3>
                <address>4/5, Vasant Kunj Road, New Delhi</address>
                <p><Clock3 size={15} aria-hidden="true" /> Mon-Sat • 9:00 AM - 8:00 PM</p>
              </div>
            </section>
          </li>
        </ul>
      </div>

      <section className="nuwa-contact-enquiry" aria-labelledby="nuwa-consultation-form-heading">
        <div className="nuwa-contact-enquiry-inner">
          <ConsultationForm headingAs="h2" />
        </div>
      </section>
      </section>
      <ProblemsSection />
    </>
  );
}
