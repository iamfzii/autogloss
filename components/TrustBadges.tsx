'use client'

import { FaShieldAlt, FaCheckCircle, FaLock, FaStar, FaAward, FaCertificate } from 'react-icons/fa'

export default function TrustBadges() {
  const badges = [
    {
      icon: FaShieldAlt,
      title: "Licensed & Insured",
      description: "Fully licensed business with comprehensive insurance coverage",
      color: "from-blue-600 to-blue-700",
      borderColor: "group-hover:border-blue-200"
    },
    {
      icon: FaCheckCircle,
      title: "100% Satisfaction",
      description: "Money-back guarantee if you're not completely satisfied",
      color: "from-green-600 to-green-700",
      borderColor: "group-hover:border-green-200"
    },
    {
      icon: FaLock,
      title: "Secure Payment",
      description: "Your payment information is safe and encrypted",
      color: "from-primary-600 to-primary-700",
      borderColor: "group-hover:border-primary-200"
    },
    {
      icon: FaStar,
      title: "4.9★ Rating",
      description: "Rated excellent by 500+ happy customers",
      color: "from-amber-500 to-amber-600",
      borderColor: "group-hover:border-amber-200"
    },
    {
      icon: FaAward,
      title: "5+ Years Experience",
      description: "Trusted car detailing experts since 2018",
      color: "from-purple-600 to-purple-700",
      borderColor: "group-hover:border-purple-200"
    },
    {
      icon: FaCertificate,
      title: "Certified Professionals",
      description: "Trained and certified detailing technicians",
      color: "from-accent-600 to-accent-700",
      borderColor: "group-hover:border-accent-200"
    }
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-10">
      {badges.map((badge, index) => (
        <div
          key={index}
          className="group text-center space-y-4"
        >
          {/* Large Icon Circle */}
          <div className="relative inline-block">
            <div className={`w-20 h-20 md:w-24 md:h-24 mx-auto bg-gradient-to-br ${badge.color} rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-500 relative overflow-hidden`}>
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <badge.icon className="text-white text-3xl md:text-4xl relative z-10" />
            </div>
            {/* Decorative ring */}
            <div className={`absolute inset-0 rounded-full border-4 border-transparent ${badge.borderColor} transition-all duration-500 scale-0 group-hover:scale-125 opacity-0 group-hover:opacity-50`}></div>
          </div>

          {/* Title */}
          <h3 className="font-bold text-base md:text-lg text-primary-900 leading-tight px-2">
            {badge.title}
          </h3>

          {/* Description */}
          <p className="text-xs md:text-sm text-primary-600 leading-relaxed px-2 max-w-[200px] mx-auto">
            {badge.description}
          </p>

          {/* Bottom accent line */}
          <div className={`w-12 h-1 mx-auto bg-gradient-to-r ${badge.color} rounded-full opacity-50 group-hover:opacity-100 group-hover:w-16 transition-all duration-500`}></div>
        </div>
      ))}
    </div>
  )
}
