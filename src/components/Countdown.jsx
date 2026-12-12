
import { useEffect, useState } from 'react'

export default function Countdown() {
  const targetDate = new Date('2026-12-17T08:00:00+07:00').getTime()

  const [timeLeft, setTimeLeft] = useState({})

  useEffect(() => {
    const updateCountdown = () => {
      const distance = targetDate - Date.now()

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60)
      })
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)

    return () => clearInterval(timer)
  }, [])

  const items = [
    { label: 'HARI', value: timeLeft.days },
    { label: 'JAM', value: timeLeft.hours },
    { label: 'MENIT', value: timeLeft.minutes },
    { label: 'DETIK', value: timeLeft.seconds }
  ]

  return (
  <div className="countdown__wrapper">
    <p className="countdown__title">Counting Down</p>
    <div className="countdown">
      {items.map((item) => (
        <div className="countdown__item" key={item.label}>
          <span
  className="countdown__number"
  key={item.value}
>
            {String(item.value ?? 0).padStart(2, '0')}
          </span>
          <span className="countdown__label">{item.label}</span>
        </div>
      ))}
    </div>
    </div>
  )
}
