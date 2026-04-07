import { useState, useEffect } from "react"

interface CountdownResult {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function useCountdown(targetDate: Date): CountdownResult {
  const [countdown, setCountdown] = useState<CountdownResult>(
    calculateCountdown(targetDate)
  )

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(calculateCountdown(targetDate))
    }, 1000)

    return () => clearInterval(interval)
  }, [targetDate])

  return countdown
}

function calculateCountdown(targetDate: Date): CountdownResult {
  const now = new Date().getTime()
  const target = targetDate.getTime()
  const difference = Math.max(target - now, 0)

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor(
      (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    ),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
  }
}
