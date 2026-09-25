'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'

interface Booking {
  name: string
  service: string
  location: string
  timeAgo: string
}

const recentBookings: Booking[] = [
  { name: "Ahmed K.", service: "Car Detailing", location: "DHA", timeAgo: "2 minutes ago" },
  { name: "Sara M.", service: "Interior Clean", location: "Gulberg", timeAgo: "5 minutes ago" },
  { name: "Hassan R.", service: "Deep Wash", location: "Johar Town", timeAgo: "8 minutes ago" },
  { name: "Fatima A.", service: "General Service", location: "Model Town", timeAgo: "12 minutes ago" },
  { name: "Ali Z.", service: "Car Detailing", location: "Bahria Town", timeAgo: "15 minutes ago" },
  { name: "Ayesha N.", service: "Interior Clean", location: "Cantt", timeAgo: "18 minutes ago" }
]

export default function LiveBookingNotification() {
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Start showing bookings after 3 seconds
    let hideTimeout: NodeJS.Timeout;
    let nextBookingTimeout: NodeJS.Timeout;

    const showRandomBooking = () => {
      const randomBooking = recentBookings[Math.floor(Math.random() * recentBookings.length)];
      setCurrentBooking(randomBooking);
      setIsVisible(true);

      hideTimeout = setTimeout(() => {
        setIsVisible(false);
      }, 5000);

      nextBookingTimeout = setTimeout(showRandomBooking, Math.random() * 7000 + 8000);
    };

    const initialTimeout = setTimeout(showRandomBooking, 3000);

    return () => {
      clearTimeout(initialTimeout);
      clearTimeout(hideTimeout);
      clearTimeout(nextBookingTimeout);
    };
  }, [])

  // Don't render anything on server to prevent hydration mismatch
  if (!mounted) {
    return null
  }

  return (
    <AnimatePresence>
      {isVisible && currentBooking && (
        <motion.div
          initial={{ x: -400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -400, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-20 md:bottom-6 left-4 md:left-6 right-4 md:right-auto z-50 max-w-sm"
        >
          <div className="bg-white rounded-xl shadow-2xl p-4 border-2 border-green-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <FaCheckCircle className="text-white text-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-bold text-gray-900 text-sm">{currentBooking.name}</p>
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                </div>
                <p className="text-xs text-gray-600 mb-1">
                  Just booked <span className="font-semibold">{currentBooking.service}</span>
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{currentBooking.location}</span>
                  <span>•</span>
                  <span>{currentBooking.timeAgo}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
