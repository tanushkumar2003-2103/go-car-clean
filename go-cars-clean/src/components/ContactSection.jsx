import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '+91 123455 67891',
    email: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div id='contact' className="min-h-screen bg-[#0C2B4E] py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm mb-4">
          <span>🔧</span> Get Instant Support
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
          Get in <span className="text-amber-500">Touch</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Have questions? Need a custom wash or repair? Our expert team is ready to assist you 24/7
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Contact Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Call Us Card */}
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-5 border border-slate-700/50">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">📞</div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">Call Us</h3>
                    <p className="text-amber-400 font-medium">+91 123455 67891</p>
                    <p className="text-gray-400 text-sm mt-1">Available 24/7 for<br/>emergency services</p>
                    <button className="mt-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-1">
                      Call Now <span>→</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-5 border border-slate-700/50">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">💬</div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">WhatsApp</h3>
                    <p className="text-amber-400 font-medium">+91 98765 43210</p>
                    <p className="text-gray-400 text-sm mt-1">Quick responses within<br/>minutes</p>
                    <button className="mt-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-1">
                      Start Chat <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Email and Visit Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Email Card */}
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-5 border border-slate-700/50">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-sm">✉</div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">Email Us</h3>
                    <p className="text-amber-400 font-medium text-sm">support@gocarclean.com</p>
                    <p className="text-gray-400 text-sm mt-1">We reply within 2 hours</p>
                    <button className="mt-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-1">
                      Send Email <span>→</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Visit Us Card */}
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-5 border border-slate-700/50">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">📍</div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">Visit Us</h3>
                    <p className="text-amber-400 font-medium">Hyderabad, Telangana</p>
                    <p className="text-gray-400 text-sm mt-1">Multiple locations across the city</p>
                    <button className="mt-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-medium px-4 py-2 rounded-lg text-sm transition-colors flex items-center gap-1">
                      View Locations <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-5 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-amber-500">🕐</span>
                <h3 className="text-white font-semibold text-lg">Business Hours</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Monday</span>
                  <span className="text-gray-400">Week-Off</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Tuesday - Friday</span>
                  <span className="text-gray-400">4:00 AM - 10:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Saturday - Sunday</span>
                  <span className="text-gray-400">4:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Emergency Service</span>
                  <span className="text-amber-400">24/7 Available</span>
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700/50 text-center">
                <div className="text-amber-400 text-2xl sm:text-3xl font-bold">15 min</div>
                <div className="text-gray-400 text-xs sm:text-sm">Avg Response</div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700/50 text-center">
                <div className="text-amber-400 text-2xl sm:text-3xl font-bold">98%</div>
                <div className="text-gray-400 text-xs sm:text-sm">Satisfaction</div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700/50 text-center">
                <div className="text-amber-400 text-2xl sm:text-3xl font-bold">24/7</div>
                <div className="text-gray-400 text-xs sm:text-sm">Support</div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl h-fit">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">Send us a Message</h2>
            <p className="text-gray-500 text-sm mb-6">Fill out the form below and we'll get back to you within 15 minutes</p>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 text-sm font-medium mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 text-sm font-medium mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-sm"
                />
              </div>

              <div>
                <label className="block text-slate-700 text-sm font-medium mb-2">Service Interested In</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-sm text-gray-500"
                >
                  <option value="">Select Service</option>
                  <option value="wash">Car Wash</option>
                  <option value="repair">Car Repair</option>
                  <option value="detailing">Detailing</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 text-sm font-medium mb-2">Your Message *</label>
                <textarea
                  name="message"
                  placeholder="Tell us about your vehicle and specific requirements..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-sm resize-none"
                />
              </div>

              <button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                Send Message <span>→</span>
              </button>

              <p className="text-center text-gray-400 text-xs">
                We respect your privacy. Your information is 100% secure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}    