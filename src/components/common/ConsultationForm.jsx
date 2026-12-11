import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const TREATMENT_CATEGORIES = [
  'Hair Transplant',
  'Hair Fall Treatment',
  'PRP Treatment',
  'Acne Treatment',
  'Pigmentation Treatment',
  'Laser Hair Removal',
  'Skin Rejuvenation',
];

const CLINIC_LOCATIONS = ['Milan Clinic', 'Sapphire Centre', 'Rosewood Skin Studio'];

const ENQUIRY_FIELDS = [
  ['fullName', 'Full Name'],
  ['mobile', 'Mobile Number'],
  ['email', 'Email Address'],
  ['treatment', 'Treatment Category'],
  ['location', 'Preferred Clinic Location'],
  ['date', 'Preferred Date'],
  ['time', 'Preferred Time'],
  ['message', 'Message'],
];

export default function ConsultationForm({
  headingAs: Heading = 'h3',
  headingId = 'nuwa-consultation-form-heading',
  title = 'Your consultation details',
}) {
  const [hasPreparedEnquiry, setHasPreparedEnquiry] = useState(false);
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const details = ENQUIRY_FIELDS.flatMap(([name, label]) => {
      const value = data.get(name)?.trim();
      return value ? [`${label}: ${value}`] : [];
    });
    const subject = encodeURIComponent('Nuwa Clinic consultation enquiry');
    const body = encodeURIComponent([
      'Hello Nuwa Clinic,',
      '',
      'I would like to request a consultation.',
      '',
      ...details,
      '',
      'I consent to being contacted about this enquiry.',
    ].join('\r\n'));

    setHasPreparedEnquiry(true);
    window.location.href = `mailto:hello@nuwa-clinic.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="nuwa-consultation-form" aria-labelledby={headingId} onSubmit={handleSubmit}>
      {title && <Heading id={headingId} className="nuwa-consultation-form-heading">{title}</Heading>}
      <div className="nuwa-consultation-fields">
        <label>
          Full Name
          <input name="fullName" autoComplete="name" type="text" placeholder="Enter your full name" maxLength={100} required />
        </label>
        <label>
          Mobile Number
          <input name="mobile" autoComplete="tel" type="tel" placeholder="Enter your mobile number" minLength={7} maxLength={24} required />
        </label>
        <label className="nuwa-consultation-field-wide">
          Email Address
          <input name="email" autoComplete="email" type="email" placeholder="you@example.com" maxLength={254} required />
        </label>
        <label>
          Treatment Category
          <select name="treatment" defaultValue="" required>
            <option value="" disabled>Select a treatment</option>
            {TREATMENT_CATEGORIES.map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label>
          Preferred Clinic Location
          <select name="location" defaultValue="" required>
            <option value="" disabled>Select a clinic</option>
            {CLINIC_LOCATIONS.map((location) => <option key={location}>{location}</option>)}
          </select>
        </label>
        <label>
          <span>Preferred Date <small>(optional)</small></span>
          <input name="date" type="date" min={today} />
        </label>
        <label>
          <span>Preferred Time <small>(optional)</small></span>
          <input name="time" type="time" />
        </label>
        <label className="nuwa-consultation-field-wide">
          <span>Message <small>(optional)</small></span>
          <textarea name="message" rows={3} maxLength={450} />
        </label>
      </div>

      <label className="nuwa-consultation-consent">
        <input name="consent" type="checkbox" required />
        <span>I consent to being contacted by Nuwa Clinic regarding my enquiry and understand that my data will be handled securely.</span>
      </label>

      <div className="nuwa-consultation-actions">
        <button type="submit" className="nuwa-doctors-cta-group">
          <span className="nuwa-doctors-cta-main">Book Consultation</span>
          <span className="nuwa-doctors-cta-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
        </button>
        <p role="status">
          {hasPreparedEnquiry ? 'Send the draft from your email app to complete your enquiry.' : 'Opens a draft in your email app.'}
        </p>
      </div>
    </form>
  );
}
