'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FAQ } from '../../components/FAQ';
import { siteConfig, telHref } from '../../data/siteConfig';
import { PageHeader, containerClass, sectionPad, headingClass } from '../../components/ui/Section';
import { type Accent, Highlight, HL, CHIP, CYCLE, lastWord, primaryPill } from '../../components/ui/theme';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
    // TODO: connect to the Resend API here.
  };

  const inputClass = (hasError: boolean) =>
    `mt-2 w-full rounded-xl border px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:outline-none focus:ring-2 ${
      hasError ? 'border-red-300 focus:ring-red-200' : 'border-slate-200 focus:border-brand-300 focus:ring-brand-200'
    }`;

  const contactItems: { icon: typeof MapPin; label: string; value: string; href?: string; accent: Accent }[] = [
    { icon: MapPin, label: 'Address', value: siteConfig.contact.address, href: undefined, accent: 'blue' },
    { icon: Phone, label: 'Phone', value: siteConfig.contact.phone, href: telHref(siteConfig.contact.phone), accent: 'violet' },
    { icon: Mail, label: 'Email', value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, accent: 'coral' }
  ];

  return (
    <div className="overflow-x-clip">
      {/* Page header */}
      <PageHeader title="Get in Touch" subtitle="We'd love to hear from you — send us a message or arrange a visit." />

      {/* Contact details + form — soft blue field, form in a white card */}
      <section className="bg-tint-blue">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Details */}
            <div className="min-w-0">
              <h2 className={headingClass}>
                <Highlight text="Contact information" word="information" className={HL.blue} />
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                Get in touch through any of these channels — our admissions team is happy to help.
              </p>

              <dl className="mt-8 space-y-5">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex gap-4">
                      <span className={`inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl ${CHIP[item.accent]}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-sm font-semibold text-slate-900">{item.label}</dt>
                        <dd className="mt-1 text-slate-600">
                          {item.href ? (
                            <a href={item.href} className="transition hover:text-brand-700">
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>

              {/* WhatsApp */}
              <div className="mt-8">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.207zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="min-w-0 rounded-3xl bg-white p-8 shadow-card">
              {submitted && (
                <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4">
                  <p className="text-sm font-semibold text-green-800">
                    ✓ Thank you! Your message has been received. We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-900">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass(Boolean(errors.name))}
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-900">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={inputClass(Boolean(errors.email))}
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-900">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    className={inputClass(Boolean(errors.subject))}
                  />
                  {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-900">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    rows={6}
                    className={`${inputClass(Boolean(errors.message))} resize-none`}
                  />
                  {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
                </div>

                <button type="submit" className={`${primaryPill} w-full`}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="max-w-2xl">
            <h2 className={headingClass}>
              <Highlight text="Visit our campus" word="campus" className={HL.coral} />
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{siteConfig.contact.address}</p>
          </div>
          {/* Placeholder map location — replace with the school's real address/embed. */}
          <div className="mt-8 h-[28rem] overflow-hidden rounded-[2rem] shadow-card">
            <iframe
              title="Map showing the location of Semester College (sample location)"
              src="https://www.google.com/maps?q=Ikeja,%20Lagos&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </section>

      {/* FAQ — soft violet field */}
      <section className="bg-tint-violet">
        <div className={`${containerClass} ${sectionPad}`}>
          <div className="mx-auto max-w-3xl">
            <h2 className={headingClass}>
              <Highlight text="Frequently asked questions" word={lastWord('Frequently asked questions')} className={HL.violet} />
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Answers to some of the questions families ask us most often.
            </p>
            <div className="mt-8">
              <FAQ />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
