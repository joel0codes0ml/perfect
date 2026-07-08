import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const contactDetails = [
    {
      title: 'Our Location',
      info: 'Mtongwe Road, Nairobi, Kenya',
      sub: 'Central Hub servicing Kilimani, Westlands, and greater Nairobi',
      icon: MapPin,
      color: 'text-rose-500',
      bgColor: 'bg-rose-50'
    },
    {
      title: 'Phone Numbers',
      info: '+254 700 000 000',
      sub: 'Call us today for a quick pricing overview over the phone',
      icon: Phone,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      href: 'tel:+254700000000'
    },
    {
      title: 'Email Address',
      info: 'info@perfectcleaning.co.ke',
      sub: 'Send us photos of your stained sofas or office floor plan',
      icon: Mail,
      color: 'text-brand-green',
      bgColor: 'bg-emerald-50',
      href: 'mailto:info@perfectcleaning.co.ke'
    },
  ];

  return (
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-brand-green font-mono text-xs font-bold uppercase tracking-widest block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-navy tracking-tight">
            We Are Located Along Mtongwe Road
          </h2>
          <p className="text-slate-600">
            Reach out via phone, email, or a quick WhatsApp text. Better yet, drop by our offices or let us dispatch a cleaning crew straight to your address.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Details Column (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Contact list cards */}
            <div className="space-y-6">
              {contactDetails.map((det) => {
                const IconComp = det.icon;
                const WrapperTag = det.href ? 'a' : 'div';
                return (
                  <motion.div
                    key={det.title}
                    whileHover={det.href ? { x: 5 } : {}}
                    className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex items-start space-x-4 transition-all"
                  >
                    <div className={`p-3.5 rounded-xl ${det.bgColor} ${det.color} shrink-0`}>
                      <IconComp className="h-5.5 w-5.5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base leading-tight mb-1">
                        {det.title}
                      </h3>
                      {det.href ? (
                        <a
                          href={det.href}
                          className="font-semibold text-brand-navy hover:text-brand-green text-sm sm:text-base transition-colors"
                        >
                          {det.info}
                        </a>
                      ) : (
                        <p className="font-semibold text-slate-800 text-sm sm:text-base">{det.info}</p>
                      )}
                      <p className="text-slate-400 text-xs mt-1 leading-normal">{det.sub}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick WhatsApp & Business Hours */}
            <div className="bg-brand-navy text-white p-6 rounded-2xl space-y-6">
              
              {/* WhatsApp direct chat button */}
              <div className="space-y-3">
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Need an instant quote on WhatsApp?</p>
                <a
                  href="https://wa.me/254700000000?text=Hi%20Perfect%20Cleaning,%20I'd%20like%20to%20request%20a%20free%20quote%20for%20sofa/carpet%20cleaning."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white py-3.5 px-6 rounded-xl font-bold transition-all shadow-md w-full"
                >
                  <MessageCircle className="h-5.5 w-5.5" />
                  <span>Chat with Us on WhatsApp</span>
                </a>
              </div>

              {/* Hours of operation */}
              <div className="pt-4 border-t border-slate-800 space-y-3.5">
                <div className="flex items-center space-x-2.5 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                  <Clock className="h-4.5 w-4.5 text-brand-green" />
                  <span>Business Hours</span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Monday - Friday</span>
                    <span className="font-bold font-mono">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Saturday</span>
                    <span className="font-bold font-mono">8:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Sunday</span>
                    <span className="font-bold text-brand-green font-mono">Emergency / On Call</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Interactive Map Embed (Right) */}
          <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl p-3 flex flex-col justify-between min-h-[350px]">
            
            {/* Elegant Map Container */}
            <div className="rounded-2xl overflow-hidden h-full min-h-[300px] w-full relative">
              
              {/* Google Map iframe embed for Mtongwe Road, Nairobi */}
              <iframe
                title="Perfect Cleaning Services Location, Mtongwe Road, Nairobi, Kenya"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.163013217036!2d36.7877202!3d-1.2920659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10b71b000001%3A0x6b4fb43000000000!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2ske!4v1714200000000!5m2!1sen!2ske"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
              
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-brand-navy flex items-center space-x-1">
                <MapPin className="h-4 w-4 text-rose-500" />
                <span>Mtongwe Road, Nairobi, Kenya</span>
              </span>
              <span className="italic font-medium">Free site assessment within a 15km radius!</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
