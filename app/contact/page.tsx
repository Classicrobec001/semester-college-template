'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FAQ } from '../../components/FAQ';

// Note: Metadata export won't work in 'use client' components
// This is a limitation of Next.js App Router
// Consider extracting static metadata separately if needed

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Show success message
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
    
    // TODO: Connect to Resend API here
    console.log('Form data ready to send:', formData);
  };

  return (
    <div className="space-y-0">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            We'd love to hear from you. Send us a message!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left Column - Contact Details */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-950">Contact Information</h2>
                <p className="mt-2 text-slate-600">
                  Get in touch with us through any of these channels.
                </p>
              </div>

              {/* Address */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950">Address</h3>
                  <p className="mt-1 text-slate-600">[ADDRESS]</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950">Phone</h3>
                  <p className="mt-1 text-slate-600">[PHONE]</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950">Email</h3>
                  <p className="mt-1 text-slate-600">[EMAIL]</p>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-12">
                <h3 className="font-semibold text-slate-950 mb-4">Location</h3>
                <div className="h-80 rounded-2xl bg-slate-200 flex items-center justify-center border-2 border-dashed border-slate-300">
                  <span className="text-slate-500 font-medium">
                    [Embedded Google Map will go here]
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div>
              {submitted && (
                <div className="mb-6 rounded-xl bg-green-50 border border-green-200 p-4">
                  <p className="text-sm font-semibold text-green-800">
                    ✓ Thank you! Your message has been received. We'll get back to you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-950">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`mt-2 w-full rounded-lg border px-4 py-3 text-slate-950 placeholder-slate-400 transition focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-red-300 focus:ring-red-200'
                        : 'border-slate-300 focus:ring-blue-200'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-950">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`mt-2 w-full rounded-lg border px-4 py-3 text-slate-950 placeholder-slate-400 transition focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-red-300 focus:ring-red-200'
                        : 'border-slate-300 focus:ring-blue-200'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Subject Field */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-slate-950">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    className={`mt-2 w-full rounded-lg border px-4 py-3 text-slate-950 placeholder-slate-400 transition focus:outline-none focus:ring-2 ${
                      errors.subject
                        ? 'border-red-300 focus:ring-red-200'
                        : 'border-slate-300 focus:ring-blue-200'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-600">{errors.subject}</p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-950">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message here..."
                    rows={6}
                    className={`mt-2 w-full rounded-lg border px-4 py-3 text-slate-950 placeholder-slate-400 transition focus:outline-none focus:ring-2 resize-none ${
                      errors.message
                        ? 'border-red-300 focus:ring-red-200'
                        : 'border-slate-300 focus:ring-blue-200'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-95"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — shared with the About page (data/faq.ts) */}
      <section className="bg-slate-50 px-6 py-20 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-950 sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-slate-600">
            Answers to some of the questions families ask us most often.
          </p>
          <div className="mt-8">
            <FAQ />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;

