'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaWhatsapp, FaGift } from 'react-icons/fa'

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [hasShown, setHasShown] = useState(false)

  useEffect(() => {
    // Check if popup has been shown in this session
    const popupShown = sessionStorage.getItem('exitPopupShown')
    if (popupShown) {
      setHasShown(true)
      return
    }

    const handleMouseLeave = (e: MouseEvent) => {
      // Only trigger if mouse leaves from top of viewport
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true)
        setHasShown(true)
        sessionStorage.setItem('exitPopupShown', 'true')
      }
    }

    // Add event listener after 5 seconds
    const timer = setTimeout(() => {
      document.body.addEventListener('mouseleave', handleMouseLeave)
    }, 5000)

    return () => {
      clearTimeout(timer)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [hasShown])

  const handleClose = () => {
    setIsVisible(false)
  }

  const handleClaim = () => {
    const message = "Hi AutoGloss! I'd like to claim my 25% discount for first-time customers!"
    const whatsappUrl = `https://wa.me/923211193183?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    handleClose()
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={handleClose}
          />

          {/* Popup */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-md"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors z-10"
              >
                <FaTimes className="text-gray-600" />
              </button>

              {/* Header with gradient */}
              <div className="bg-gradient-to-br from-accent-500 to-accent-600 p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                </div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <FaGift className="text-accent-600 text-2xl" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2">Wait! Don't Go!</h2>
                  <p className="text-accent-100 text-lg">We have a special offer just for you</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 text-center space-y-6">
                <div>
                  <div className="inline-block bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full font-bold text-sm mb-3">
                    EXCLUSIVE FIRST-TIME OFFER
                  </div>
                  <div className="text-6xl font-bold text-transparent bg-gradient-to-r from-accent-600 to-accent-700 bg-clip-text mb-2">
                    25% OFF
                  </div>
                  <p className="text-gray-600 text-lg">Your First Car Detailing Service</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm text-gray-700">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span>Valid for any detailing service</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span>No minimum purchase required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span>Limited time offer - expires today!</span>
                  </div>
                </div>

                <button
                  onClick={handleClaim}
                  className="w-full bg-gradient-to-r from-[#25D366] to-[#20BA59] hover:from-[#20BA59] hover:to-[#1BA84E] text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  <FaWhatsapp className="text-2xl" />
                  <span>Claim My 25% Discount</span>
                </button>

                <p className="text-xs text-gray-500">
                  Click above to claim via WhatsApp. Offer valid for new customers only.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
