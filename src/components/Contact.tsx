import { useState } from 'react';
import { Send, MapPin, Mail, Phone, Clock, Facebook, Wand, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    eventDate: '',
    eventStartTime: '',
    eventEndTime: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-light-50 to-light-100 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-200/40 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-200/40 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      {/* Gold Firefly particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full animate-firefly"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: i % 3 === 0 
                ? 'radial-gradient(circle, #FFD700 0%, transparent 70%)'
                : i % 3 === 1
                ? 'radial-gradient(circle, #FFC107 0%, transparent 70%)'
                : 'radial-gradient(circle, #FFB300 0%, transparent 70%)',
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-accent-500 text-sm font-semibold tracking-wider uppercase mb-4">
            <Wand className="w-4 h-4" />
            Get in Touch
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            Let's Create Something
            <span className="text-gradient"> Magical</span>
          </h2>
          <p className="text-primary-700/80 max-w-2xl mx-auto text-lg">
            Ready to add a splash of wonder to your event or production? Fill out the form below and I'll get back to you within 24 hours.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full mt-6" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info Side */}
          <div className="lg:col-span-2 space-y-8">
            {/* Info Card */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 text-white shadow-xl border border-primary-500/30">
              <h3 className="font-display text-2xl font-bold mb-6">Contact Details</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Email</p>
                    <p className="font-medium text-white">hello@wonderfullywhimsical.art</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Phone</p>
                    <p className="font-medium text-white">Available upon request</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Service Area</p>
                    <p className="font-medium text-white">Available for travel, local Perth metro areas</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Response Time</p>
                    <p className="font-medium text-white">Within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-white/70 text-sm mb-3">Follow me on social media</p>
                <a
                  href="https://www.facebook.com/people/Wonderfully-Whimsical-Artistry/100063550795317/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white/15 hover:bg-white/25 rounded-xl px-5 py-3 transition-colors"
                >
                  <Facebook className="w-5 h-5 text-white" />
                  <span className="font-medium text-sm text-white">Wonderfully Whimsical Artistry</span>
                </a>
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-white rounded-2xl p-6 border border-primary-200 shadow-sm">
              <h4 className="font-display text-lg font-bold text-primary-900 mb-3">Booking Tips</h4>
              <ul className="space-y-2 text-sm text-primary-800/80">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
                  Book 2–4 weeks in advance for best availability
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
                  Last-minute bookings considered based on availability
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
                  Custom quotes for production &amp; multi-day events
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" />
                  Travel fees may apply for locations beyond service area
                </li>
              </ul>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-xl border border-primary-200 p-8 lg:p-10">
              {submitted ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-accent-300">
                    <CheckCircle className="w-10 h-10 text-accent-600" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-primary-900 mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-primary-700/80 max-w-md mx-auto mb-6">
                    Thank you for reaching out! I'll review your inquiry and get back to you within 24 hours. Can't wait to create something magical together!
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ 
                        firstName: '', 
                        lastName: '', 
                        email: '', 
                        phone: '', 
                        service: '', 
                        eventDate: '', 
                        eventStartTime: '', 
                        eventEndTime: '', 
                        message: '' 
                      });
                    }}
                    className="text-accent-600 font-semibold hover:text-accent-700 transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* First & Last Name - Split Fields */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-primary-800 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="Jane"
                        className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-white focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all text-primary-900 placeholder:text-primary-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-primary-800 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Smith"
                        className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-white focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all text-primary-900 placeholder:text-primary-400"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-primary-800 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-white focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all text-primary-900 placeholder:text-primary-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-primary-800 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(04) 123 456 789"
                        className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-white focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all text-primary-900 placeholder:text-primary-400"
                      />
                    </div>
                  </div>

                  {/* Service & Event Date */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-primary-800 mb-2">
                        Service Interested In *
                      </label>
                      <select
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-white focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all text-primary-900 appearance-none"
                      >
                        <option value="" className="bg-white text-primary-900">Select a service...</option>
                        <option value="face-painting" className="bg-white text-primary-900">🎨 Face Painting</option>
                        <option value="production-makeup" className="bg-white text-primary-900">🎬 Production Makeup</option>
                        <option value="both" className="bg-white text-primary-900">✨ Both Services</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-primary-800 mb-2">
                        Event Date
                      </label>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-white focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all text-primary-900"
                      />
                    </div>
                  </div>

                  {/* Event Start & End Time - NEW FIELDS */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-primary-800 mb-2">
                        Event Start Time
                      </label>
                      <input
                        type="time"
                        name="eventStartTime"
                        value={formData.eventStartTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-white focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all text-primary-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-primary-800 mb-2">
                        Event End Time
                      </label>
                      <input
                        type="time"
                        name="eventEndTime"
                        value={formData.eventEndTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-white focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all text-primary-900"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-primary-800 mb-2">
                      Tell Me About Your Event *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details about your event — type of event, number of guests, theme, location, and any special requests..."
                      className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-white focus:border-accent-500 focus:ring-2 focus:ring-accent-200 outline-none transition-all text-primary-900 placeholder:text-primary-400 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary-500 via-primary-600 to-accent-500 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-accent-500/25 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 group"
                  >
                    <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    Send My Inquiry
                  </button>

                  <p className="text-center text-xs text-primary-500">
                    By submitting this form, you agree to be contacted regarding your inquiry. Your information will never be shared.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}