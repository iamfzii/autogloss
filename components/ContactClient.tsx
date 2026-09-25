'use client'


import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock, FaFacebook, FaInstagram } from 'react-icons/fa'
import { useState } from 'react'
import FadeInView from '@/components/FadeInView'
import { serviceAreas } from '@/lib/serviceAreas'

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Generate WhatsApp message
    const message = `*New Contact Form Submission*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Phone:* ${formData.phone}%0A*Service Interest:* ${formData.service}%0A*Message:* ${formData.message}`

    // Redirect to WhatsApp
    window.location.href = `https://wa.me/923211193183?text=${message}`
  }

  const contactInfo = [
    {
      icon: FaPhone,
      title: "Phone",
      detail: "0321-1193183",
      link: "tel:+923211193183",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      detail: "0321-1193183",
      link: "https://wa.me/923211193183",
      color: "from-green-600 to-green-700"
    },
    {
      icon: FaEnvelope,
      title: "Email",
      detail: "info@autogloss.pk",
      link: "mailto:info@autogloss.pk",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: FaMapMarkerAlt,
      title: "Location",
      detail: "All areas of Lahore (we come to you)",
      link: "https://maps.google.com",
      color: "from-red-500 to-pink-600"
    }
  ]

  const workingHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 8:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 9:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 6:00 PM" }
  ]

  const services = [
    "Car Detailing",
    "General Service",
    "Interior Clean",
    "Deep Wash",
    "Paint Correction",
    "Ceramic Coating",
    "Other"
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <FadeInView>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Get In Touch
              </h1>
            </FadeInView>
            <FadeInView delay={0.2}>
              <p className="text-xl text-primary-100 leading-relaxed">
                Have questions? Need a quote? We're here to help! Reach out and let's discuss how we can make your car look extraordinary.
              </p>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Contact Information</h2>
            <p className="text-base md:text-lg text-gray-600">Choose your preferred way to reach us</p>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {contactInfo.map((info, index) => (
              <FadeInView delay={index * 0.1} key={index}>
                <a
                  href={info.link}
                  target={info.title !== "Location" ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 active:scale-95 transition-all duration-300 group block min-h-[180px] flex flex-col justify-center"
                >
                  {/* Icon */}
                  <div className={`w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mb-4 mx-auto md:mx-0 group-hover:scale-110 group-active:scale-100 transition-transform duration-300 shadow-md`}>
                    <info.icon className="text-white text-2xl md:text-3xl" />
                  </div>

                  {/* Content */}
                  <div className="text-center md:text-left">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">{info.title}</h3>
                    <p className="text-sm md:text-base text-gray-600 break-words">{info.detail}</p>
                  </div>

                  {/* Tap indicator for mobile */}
                  <div className="mt-4 md:hidden text-center">
                    <span className="inline-block text-xs text-primary-600 font-semibold px-3 py-1 bg-primary-50 rounded-full">
                      Tap to {info.title === "Phone" ? "call" : info.title === "WhatsApp" ? "chat" : info.title === "Email" ? "email" : "view"}
                    </span>
                  </div>
                </a>
              </FadeInView>
            ))}
          </div>

          {/* Quick Action Buttons - Mobile Optimized */}
          <div className="mt-8 md:mt-12 flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <a
              href="https://wa.me/923211193183"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-[#25D366] to-[#20BA59] hover:from-[#20BA59] hover:to-[#1BA84E] text-white px-6 py-4 rounded-xl font-bold text-base md:text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all duration-300"
            >
              <FaWhatsapp className="text-2xl" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="tel:+923211193183"
              className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white px-6 py-4 rounded-xl font-bold text-base md:text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all duration-300"
            >
              <FaPhone className="text-xl" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content - Form & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <FadeInView direction="left">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8 border-2 border-primary-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                      placeholder="Ahmed Khan"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                        placeholder="ahmed@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                        placeholder="0321-1193183"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Service Interested In *</label>
                    <select
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary-600 focus:outline-none transition-colors"
                    >
                      <option value="">Select a service...</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-600 focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your requirements..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 rounded-lg font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message via WhatsApp'}
                  </button>

                  <p className="text-sm text-gray-600 text-center">
                    * Required fields. We'll respond within 24 hours.
                  </p>
                </form>
              </div>
            </FadeInView>

            {/* Info Sidebar */}
            <div className="space-y-8">
              <FadeInView direction="right">
                {/* Working Hours */}
                <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
                  <div className="flex items-center space-x-3 mb-6">
                    <FaClock className="text-3xl text-accent-400" />
                    <h3 className="text-2xl font-bold">Working Hours</h3>
                  </div>
                  <div className="space-y-4">
                    {workingHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center py-3 border-b border-white/20 last:border-0">
                        <span className="font-semibold">{schedule.day}</span>
                        <span className="text-primary-100">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                    <p className="text-sm text-primary-100">
                      💡 Book online 24/7 and choose your preferred time slot!
                    </p>
                  </div>
                </div>
              </FadeInView>

              <FadeInView direction="right" delay={0.2}>
                {/* Social Media */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Follow Us</h3>
                  <div className="space-y-4">
                    <a
                      href="https://facebook.com/autogloss"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group"
                    >
                      <FaFacebook className="text-3xl text-blue-600 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-bold text-gray-900">Facebook</p>
                        <p className="text-sm text-gray-600">@autogloss</p>
                      </div>
                    </a>
                    <a
                      href="https://instagram.com/autogloss"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-4 p-4 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors group"
                    >
                      <FaInstagram className="text-3xl text-pink-600 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-bold text-gray-900">Instagram</p>
                        <p className="text-sm text-gray-600">@autogloss</p>
                      </div>
                    </a>
                  </div>
                </div>
              </FadeInView>

              <FadeInView direction="right" delay={0.4}>
                {/* Quick Response */}
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">Need Immediate Help?</h3>
                  <p className="mb-6 text-green-50">
                    Chat with us on WhatsApp for instant responses and quick quotes!
                  </p>
                  <a
                    href="https://wa.me/923211193183"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-3 bg-white text-green-600 py-4 rounded-lg font-bold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    <FaWhatsapp className="text-2xl" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </FadeInView>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">Our Service Area</h2>
              <p className="text-base md:text-xl text-gray-600">Mobile doorstep service — we come to your home or office anywhere in Lahore</p>
            </div>
          </FadeInView>

          {/* Google Maps Embed */}
          <FadeInView delay={0.2}>
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-primary-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217775.19113592975!2d73.99165358671873!3d31.4764102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2ee97f66904e09eb%3A0x726549badfa1102a!2sAutogloss!5e0!3m2!1sen!2s!4v1767613330480!5m2!1sen!2s"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full md:h-[450px]"
                title="AutoGloss Mobile Car Detailing - Service Area Lahore"
              ></iframe>
            </div>
          </FadeInView>

          {/* Address Card Below Map */}
          <FadeInView delay={0.4}>
            <div className="mt-6 md:mt-8 bg-white rounded-2xl p-6 md:p-8 shadow-lg border-2 border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <FaMapMarkerAlt className="text-white text-lg md:text-xl" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2 text-base md:text-lg">Service Area</h4>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">All areas of Lahore, Punjab, Pakistan — see the full list below</p>
                  </div>
                </div>

                {/* Get Directions */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <FaWhatsapp className="text-white text-lg md:text-xl" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2 text-base md:text-lg">Check Your Area</h4>
                    <a
                      href="https://wa.me/923211193183?text=Hi!%20Do%20you%20serve%20my%20area%20in%20Lahore%3F"
                      className="text-primary-600 hover:text-primary-800 font-medium text-sm md:text-base inline-flex items-center gap-1 active:scale-95 transition-transform"
                    >
                      Ask via WhatsApp
                      <span className="text-xs">→</span>
                    </a>
                  </div>
                </div>

                {/* Service Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <FaClock className="text-white text-lg md:text-xl" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2 text-base md:text-lg">Service Hours</h4>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                      Mon-Sat: 9AM-8PM<br />
                      Sun: 10AM-6PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeInView>

          {/* Areas We Serve */}
          <FadeInView delay={0.5}>
            <div className="mt-6 md:mt-8 bg-white rounded-2xl p-6 md:p-8 shadow-lg border-2 border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 text-lg md:text-xl text-center">Areas We Serve in Lahore</h3>
              <ul className="flex flex-wrap justify-center gap-2">
                {serviceAreas.map((area) => (
                  <li key={area} className="inline-flex items-center gap-1.5 bg-gray-50 rounded-full px-3 py-1.5 border border-gray-200 text-sm text-gray-700">
                    <FaMapMarkerAlt className="text-primary-600 text-xs" />
                    {area}
                  </li>
                ))}
              </ul>
              <p className="text-center text-sm text-gray-500 mt-4">Don&apos;t see your area? We cover all of Lahore — just ask on WhatsApp.</p>
            </div>
          </FadeInView>
        </div>
      </section>

      <Footer />
    </div>
  )
}