'use client'

import { useState } from 'react'
import { FaCheckCircle, FaCar, FaCalendar, FaUser, FaPhone, FaMapMarkerAlt, FaWhatsapp, FaClock } from 'react-icons/fa'
import FadeInView from '@/components/FadeInView'

interface FormData {
  service: string
  vehicleType: string
  addons: string[]
  name: string
  phone: string
  email: string
  address: string
  date: string
  time: string
}

interface Service {
  name: string;
  price: string;
  popular: boolean;
}

export default function BookingForm({ services }: { services: Service[] }) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    service: '',
    vehicleType: '',
    addons: [],
    name: '',
    phone: '',
    email: '',
    address: '',
    date: '',
    time: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const totalSteps = 4

  const vehicleTypes = ['Sedan', 'SUV', 'Hatchback', 'Luxury']

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ]

  const addonServices = [
    { name: 'HeadLight Restoration', price: 'Rs. 2,000' },
    { name: 'Trim Restoration', price: 'Rs. 2,000' },
    { name: 'Fabric & Carpet Cleaning', price: 'Rs. 2,000' }
  ]

  const toggleAddon = (addonName: string) => {
    setFormData(prev => ({
      ...prev,
      addons: prev.addons.includes(addonName)
        ? prev.addons.filter(a => a !== addonName)
        : [...prev.addons, addonName]
    }))
  }
  const handleNext = () => {
    const currentErrors = validateCurrentStep()
    if (Object.keys(currentErrors).length === 0) {
      setErrors({})
      setCurrentStep(currentStep + 1)
    } else {
      setErrors(currentErrors)
    }
  }

  const handleBack = () => {
    setErrors({})
    setCurrentStep(currentStep - 1)
  }

  const validatePhone = (phone: string): boolean => {
    // Pakistani phone number validation
    const phoneRegex = /^(03|3)\d{9}$/
    return phoneRegex.test(phone.replace(/[-\s]/g, ''))
  }

  const validateEmail = (email: string): boolean => {
    if (!email) return true // Email is optional
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateCurrentStep = (): Partial<FormData> => {
    const newErrors: Partial<FormData> = {}

    switch (currentStep) {
      case 1:
        if (!formData.service) {
          newErrors.service = 'Please select a service'
        }
        if (!formData.vehicleType) {
          newErrors.vehicleType = 'Please select your vehicle type'
        }
        break
      case 2:
        if (!formData.name || formData.name.trim().length < 2) {
          newErrors.name = 'Please enter your full name (at least 2 characters)'
        }
        if (!formData.phone) {
          newErrors.phone = 'Phone number is required'
        } else if (!validatePhone(formData.phone)) {
          newErrors.phone = 'Please enter a valid Pakistani phone number (e.g., 03001234567)'
        }
        if (formData.email && !validateEmail(formData.email)) {
          newErrors.email = 'Please enter a valid email address'
        }
        break
      case 3:
        if (!formData.address || formData.address.trim().length < 10) {
          newErrors.address = 'Please provide a complete address (at least 10 characters)'
        }
        if (!formData.date) {
          newErrors.date = 'Please select a date'
        } else {
          const selectedDate = new Date(formData.date)
          const today = new Date()
          today.setHours(0, 0, 0, 0)
          if (selectedDate < today) {
            newErrors.date = 'Please select a future date'
          }
        }
        break
      case 4:
        if (!formData.time) {
          newErrors.time = 'Please select a time slot'
        }
        break
    }

    return newErrors
  }

  const isStepValid = (): boolean => {
    return Object.keys(validateCurrentStep()).length === 0
  }

  const handleSubmit = async () => {
    const currentErrors = validateCurrentStep()
    if (Object.keys(currentErrors).length === 0) {
      setIsSubmitting(true)
      setErrors({})

      try {
        // Here you would typically send data to your backend
        console.log('Form submitted:', formData)

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        setIsSubmitted(true)

        // Prepare WhatsApp message
        const addonsText = formData.addons.length > 0 ? `\nAddons: ${formData.addons.join(', ')}` : ''
        const message = `Hi AutoGloss! I want to book:\n\nService: ${formData.service}${addonsText}\nVehicle: ${formData.vehicleType}\nName: ${formData.name}\nPhone: ${formData.phone}${formData.email ? `\nEmail: ${formData.email}` : ''}\nAddress: ${formData.address}\nDate: ${formData.date}\nTime: ${formData.time}`
        const whatsappUrl = `https://wa.me/923211193183?text=${encodeURIComponent(message)}`

        // Open WhatsApp after a short delay
        setTimeout(() => {
          window.open(whatsappUrl, '_blank')
        }, 1500)
      } catch (error) {
        console.error('Booking error:', error)
        setErrors({ name: 'An error occurred. Please try again.' })
      } finally {
        setIsSubmitting(false)
      }
    } else {
      setErrors(currentErrors)
    }
  }

  const progressPercentage = (currentStep / totalSteps) * 100

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-4">
        <FadeInView>
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <FaCheckCircle className="text-green-600 text-5xl" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
            <p className="text-gray-600 mb-6">
              Thank you {formData.name}! Your booking has been received. We&apos;ll confirm your appointment shortly via WhatsApp.
            </p>
            <div className="bg-gray-50 rounded-xl p-6 mb-6 text-left space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Service:</span>
                <span className="font-bold text-gray-900">{formData.service}</span>
              </div>
              {formData.addons.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Add-ons:</span>
                  <span className="font-bold text-gray-900 text-right">{formData.addons.join(', ')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span className="font-bold text-gray-900">{formData.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time:</span>
                <span className="font-bold text-gray-900">{formData.time}</span>
              </div>
            </div>
            <a
              href="https://wa.me/923211193183"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all duration-300 w-full"
            >
              <FaWhatsapp className="text-2xl" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </FadeInView>
      </div>)
  }

  return (
    <div className="bg-white/95 backdrop-blur-2xl p-4 md:p-6 space-y-3 md:space-y-4 border-2 border-accent-400 max-w-full rounded-3xl shadow-2xl">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <h2 className="text-lg md:text-xl font-bold text-dark-50">Book Your Service</h2>
          <span className="text-xs font-bold text-accent-400 bg-accent-400/10 px-2 py-1 rounded-lg">
            {currentStep}/{totalSteps}
          </span>
        </div>
        <div className="w-full bg-dark-100 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-accent-500 to-accent-400 h-full rounded-full transition-all duration-500 ease-out shadow-lg"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Form Steps */}
      <div className="min-h-[260px] md:min-h-[280px]">
        {/* Step 1: Service Selection + Vehicle Type */}
        {currentStep === 1 && (
          <div className="space-y-3 animate-fade-up">
            <div className="text-center mb-3 md:mb-4">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                <FaCar className="text-2xl md:text-3xl text-white" />
              </div>
              <h3 className="text-sm md:text-base font-bold text-dark-50 mb-1">Select Service & Vehicle</h3>
              <p className="text-xs text-dark-300">Choose what you need</p>
            </div>

            {/* Service Selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-dark-50 block">Service Type</label>
              {services.map((service) => (
                <button
                  key={service.name}
                  onClick={() => setFormData({ ...formData, service: service.name })}
                  className={`w-full p-2 md:p-2.5 rounded-lg border-2 text-left transition-all duration-200 ${formData.service === service.name
                    ? 'border-accent-500 bg-accent-50 shadow-md'
                    : 'border-dark-200 hover:border-accent-400 bg-white'
                    }`}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-dark-50 text-xs md:text-sm">{service.name}</h4>
                      <p className="text-xs text-dark-400">{service.price}</p>
                    </div>
                    {formData.service === service.name && (
                      <FaCheckCircle className="text-accent-500 text-lg" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Vehicle Type Selection */}
            {formData.service && (
              <div className="space-y-2 animate-fade-up">
                <label className="text-xs font-semibold text-dark-50 block">Vehicle Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {vehicleTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setFormData({ ...formData, vehicleType: type })}
                      className={`p-2.5 rounded-lg border-2 font-semibold text-sm transition-all duration-200 ${formData.vehicleType === type
                        ? 'border-primary-600 bg-primary-50 text-primary-900 shadow-md'
                        : 'border-primary-200 text-primary-700 hover:border-primary-400'
                        }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Addon Services - Tag Style */}
            {
              formData.service && formData.vehicleType && (
                <div className="space-y-2 animate-fade-up">
                  <label className="text-xs font-semibold text-dark-50 block">Add-on Services <span className="text-dark-400 font-normal">(Optional)</span></label>
                  <div className="flex flex-wrap gap-2">
                    {addonServices.map((addon) => (
                      <button
                        key={addon.name}
                        onClick={() => toggleAddon(addon.name)}
                        className={`px-3 py-1.5 rounded-full border-2 text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${formData.addons.includes(addon.name)
                          ? 'border-accent-500 bg-accent-50 text-accent-700 shadow-sm'
                          : 'border-dark-200 text-dark-400 hover:border-accent-300 hover:text-accent-600'
                          }`}
                      >
                        {formData.addons.includes(addon.name) && (
                          <FaCheckCircle className="text-accent-500 text-xs" />
                        )}
                        <span>{addon.name}</span>
                        <span className="text-dark-400">+{addon.price}</span>
                      </button>
                    ))}
                  </div>
                  {formData.addons.length > 0 && (
                    <p className="text-xs text-accent-600 font-medium">
                      {formData.addons.length} addon{formData.addons.length > 1 ? 's' : ''} selected
                    </p>
                  )}
                </div>
              )
            }
          </div>
        )
        }

        {/* Step 2: Contact Info */}
        {
          currentStep === 2 && (
            <div className="space-y-3 animate-fade-up">
              <div className="text-center mb-4">
                <FaUser className="text-3xl text-primary-600 mx-auto mb-2" />
                <h3 className="text-base font-semibold text-primary-900 mb-1">Your Information</h3>
                <p className="text-xs text-primary-600">How can we reach you?</p>
              </div>
              <div className="space-y-2">
                <div>
                  <label className="text-xs font-medium text-primary-700 mb-1 block">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-sm border-2 border-primary-200 rounded-xl focus:border-primary-600 focus:outline-none transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-primary-700 mb-1 block">Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 text-sm border-2 border-primary-200 rounded-xl focus:border-primary-600 focus:outline-none transition-colors"
                    placeholder="03XX-XXXXXXX"
                  />
                </div>
              </div>
            </div>
          )
        }

        {/* Step 3: Address + Date */}
        {
          currentStep === 3 && (
            <div className="space-y-3 animate-fade-up">
              <div className="text-center mb-4">
                <FaMapMarkerAlt className="text-3xl text-primary-600 mx-auto mb-2" />
                <h3 className="text-base font-semibold text-primary-900 mb-1">Location & Date</h3>
                <p className="text-xs text-primary-600">Where and when?</p>
              </div>
              <div className="space-y-2">
                <div>
                  <label className="text-xs font-medium text-primary-700 mb-1 block">Complete Address *</label>
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 text-sm border-2 border-primary-200 rounded-xl focus:border-primary-600 focus:outline-none transition-colors resize-none"
                    placeholder="House/Flat #, Street, Area..."
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-primary-700 mb-1 block">Select Date *</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 text-sm border-2 border-primary-200 rounded-xl focus:border-primary-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>
          )
        }

        {/* Step 4: Time */}
        {
          currentStep === 4 && (
            <div className="space-y-3 animate-fade-up">
              <div className="text-center mb-4">
                <FaClock className="text-3xl text-primary-600 mx-auto mb-2" />
                <h3 className="text-base font-semibold text-primary-900 mb-1">Choose Time</h3>
                <p className="text-xs text-primary-600">Select your preferred slot</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setFormData({ ...formData, time })}
                    className={`p-3 rounded-xl border-2 font-semibold text-sm transition-all duration-300 ${formData.time === time
                      ? 'border-primary-600 bg-primary-50 text-primary-900'
                      : 'border-primary-200 text-primary-700 hover:border-primary-400'
                      }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )
        }
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-2 pt-3">
        {currentStep > 1 && (
          <button
            onClick={handleBack}
            className="flex-1 bg-primary-100 hover:bg-primary-200 text-primary-900 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300"
          >
            Back
          </button>
        )}

        {
          currentStep < totalSteps ? (
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${isStepValid()
                ? 'bg-primary-900 text-white hover:bg-primary-800'
                : 'bg-primary-300 text-primary-600 cursor-not-allowed'
                }`}
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!isStepValid() || isSubmitting}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${isStepValid() && !isSubmitting
                ? 'bg-[#25D366] text-white hover:bg-[#20BA59]'
                : 'bg-primary-300 text-primary-600 cursor-not-allowed'
                }`}
            >
              <FaWhatsapp className="text-lg" />
              <span>Confirm on WhatsApp</span>
            </button>
          )
        }
      </div>
    </div>
  )
}