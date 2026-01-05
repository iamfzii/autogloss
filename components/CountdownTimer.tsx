'use client'

import { useState, useEffect } from 'react'

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Set timer to end at midnight
    const calculateTimeLeft = () => {
      const now = new Date()
      const midnight = new Date()
      midnight.setDate(midnight.getDate() + 1)
      midnight.setHours(0, 0, 0, 0)

      const difference = midnight.getTime() - now.getTime()

      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor(difference / (1000 * 60 * 60)),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatNumber = (num: number) => {
    return num.toString().padStart(2, '0')
  }

  // Show skeleton until mounted on client
  if (!mounted) {
    return (
      <div className="flex items-center gap-2">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[50px] text-center">
          <div className="text-xl md:text-2xl font-bold text-white">--</div>
          <div className="text-xs text-primary-200 uppercase">Hours</div>
        </div>
        <span className="text-white text-xl font-bold">:</span>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[50px] text-center">
          <div className="text-xl md:text-2xl font-bold text-white">--</div>
          <div className="text-xs text-primary-200 uppercase">Mins</div>
        </div>
        <span className="text-white text-xl font-bold">:</span>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[50px] text-center">
          <div className="text-xl md:text-2xl font-bold text-white">--</div>
          <div className="text-xs text-primary-200 uppercase">Secs</div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[50px] text-center">
        <div className="text-xl md:text-2xl font-bold text-white">{formatNumber(timeLeft.hours)}</div>
        <div className="text-xs text-primary-200 uppercase">Hours</div>
      </div>
      <span className="text-white text-xl font-bold">:</span>
      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[50px] text-center">
        <div className="text-xl md:text-2xl font-bold text-white">{formatNumber(timeLeft.minutes)}</div>
        <div className="text-xs text-primary-200 uppercase">Mins</div>
      </div>
      <span className="text-white text-xl font-bold">:</span>
      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[50px] text-center">
        <div className="text-xl md:text-2xl font-bold text-white">{formatNumber(timeLeft.seconds)}</div>
        <div className="text-xs text-primary-200 uppercase">Secs</div>
      </div>
    </div>
  )
}
