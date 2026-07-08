import React, { useState, useEffect } from 'react';
import { Calendar, User, Phone, Mail, MapPin, MessageSquare, CheckCircle, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking } from '../types';

interface BookingFormProps {
  prefilledService: string;
  prefilledMessage: string;
  onBookingSubmitted: () => void;
}

export default function BookingForm({ prefilledService, prefilledMessage, onBookingSubmitted }: BookingFormProps) {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState('');
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  // Sync pre-fills from props when they change
  useEffect(() => {
    if (prefilledService) {
      setServiceNeeded(prefilledService);
    }
  }, [prefilledService]);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
    }
  }, [prefilledMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Quick Validation
    if (!fullName || !phoneNumber || !serviceNeeded || !location || !preferredDate) {
      setError('Please fill in all required fields (Name, Phone, Service, Location, Date).');
      return;
    }

    setIsSubmitting(true);

    // Simulate Network delay
    setTimeout(() => {
      try {
        const newBooking: Booking = {
          id: `book-${Date.now()}`,
          fullName,
          phoneNumber,
          email: email || 'No email provided',
          serviceNeeded,
          location,
          preferredDate,
          message: message || 'No additional message',
          status: 'Pending',
          createdAt: new Date().toISOString()
        };

        // Read existing bookings from localStorage
        const existingData = localStorage.getItem('perfect_bookings');
        const bookingsList: Booking[] = existingData ? JSON.parse(existingData) : [];
        
        // Push and write back
        bookingsList.unshift(newBooking);
        localStorage.setItem('perfect_bookings', JSON.stringify(bookingsList));

        setIsSuccess(true);
        setIsSubmitting(false);
        onBookingSubmitted(); // Notify parent to refresh list
        
        // Clear Form fields
        setFullName('');
        setPhoneNumber('');
        setEmail('');
        setServiceNeeded('');
        setLocation('');
        setPreferredDate('');
        setMessage('');

      } catch (err) {
        setError('Something went wrong saving your quote request. Please try again.');
        setIsSubmitting(false);
      }
    }, 1200);
  };

  return (
    <section id="booking" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Form Explainer Card (Left) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-brand-green font-mono text-xs font-bold uppercase tracking-widest block">
                Instant Quote
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy tracking-tight leading-tight">
                Ready for a Sparkling Home or Office?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Fill out our quick booking request form. Our supervisor from Mtongwe Road will review your request, calculate an affordable price range, and call you back within 15 minutes!
              </p>
            </div>

            {/* Quick Guarantees */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <Clock className="h-5.5 w-5.5 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">15-Min Response Guarantee</h4>
                  <p className="text-slate-500 text-xs mt-0.5">We reply swiftly to phone, WhatsApp and online form bookings during business hours.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <ShieldCheck className="h-5.5 w-5.5 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Strict Eco-Friendly Formulations</h4>
                  <p className="text-slate-500 text-xs mt-0.5">All extraction shampoo products are certified non-toxic and hypoallergenic.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <Sparkles className="h-5.5 w-5.5 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Satisfaction Pledged</h4>
                  <p className="text-slate-500 text-xs mt-0.5">We don't consider the job complete until your upholstery and carpet are pristine.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actual Form Container (Right) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 lg:p-12 rounded-[2.5rem] border border-slate-100/80 shadow-2xl relative">
            
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-12 space-y-6"
                >
                  <div className="mx-auto bg-emerald-100 text-brand-green p-4 rounded-full w-20 h-20 flex items-center justify-center shadow-lg shadow-emerald-500/10">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-slate-900 text-2xl tracking-tight">
                      Booking Request Received!
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                      Thank you! Your quote request has been logged successfully. A friendly Perfect Cleaning advisor from Mtongwe Road will call you shortly on your phone.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-slate-200/60 inline-block text-xs font-mono text-slate-500 font-semibold shadow-xs">
                    💡 Check out the "Admin Bookings Dashboard" below to see your booking in real-time!
                  </div>
                  <div>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="bg-brand-navy hover:bg-slate-900 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors cursor-pointer"
                    >
                      Book Another Space
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="border-b border-slate-200 pb-3 mb-2">
                    <h3 className="font-display font-bold text-slate-900 text-xl tracking-tight">
                      Request a Free Quote
                    </h3>
                    <p className="text-xs text-slate-400">Fill in the fields below. Asterisks (*) denote required fields.</p>
                  </div>

                  {error && (
                    <div className="bg-rose-50 text-rose-600 p-3 rounded-xl border border-rose-100 text-sm font-semibold">
                      ⚠️ {error}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block uppercase tracking-wide">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Asha Kamau"
                          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block uppercase tracking-wide">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                        <input
                          type="tel"
                          required
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="e.g. +254 712 345 678"
                          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block uppercase tracking-wide">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. asha@example.com"
                          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
                        />
                      </div>
                    </div>

                    {/* Service Needed */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block uppercase tracking-wide">
                        Service Needed *
                      </label>
                      <div className="relative">
                        <Sparkles className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400 pointer-events-none" />
                        <select
                          required
                          value={serviceNeeded}
                          onChange={(e) => setServiceNeeded(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all appearance-none"
                        >
                          <option value="">-- Choose a Service --</option>
                          <option value="Sofa Cleaning">Sofa Cleaning</option>
                          <option value="Carpet Cleaning">Carpet Cleaning</option>
                          <option value="Mattress Cleaning">Mattress Cleaning</option>
                          <option value="Office Cleaning">Office Cleaning</option>
                          <option value="House Cleaning">House Cleaning</option>
                          <option value="Move-In / Move-Out Cleaning">Move-In / Move-Out Cleaning</option>
                          <option value="Commercial Cleaning">Commercial Cleaning</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {/* Location */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block uppercase tracking-wide">
                        Location / Neighborhood *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. Kilimani, Westlands, Karen..."
                          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
                        />
                      </div>
                    </div>

                    {/* Preferred Date */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 block uppercase tracking-wide">
                        Preferred Date *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400 pointer-events-none" />
                        <input
                          type="date"
                          required
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 block uppercase tracking-wide">
                      Additional Message / Details
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400" />
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. I have a 5-seater fabric sofa with tea stains, and a standard living room rug..."
                        className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-brand-green/30 focus:border-brand-green transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submission Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-green hover:bg-emerald-600 disabled:bg-emerald-400 text-white font-bold py-4 px-6 rounded-xl text-base transition-all duration-300 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 flex items-center justify-center space-x-2 cursor-pointer hover:scale-[1.01]"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <span>Request a Free Quote</span>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
