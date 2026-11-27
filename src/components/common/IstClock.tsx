import {useEffect, useState} from 'react'

function formatIstTime(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date)
}

export function IstClock() {
  const [timeString, setTimeString] = useState(() => formatIstTime(new Date()))

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeString(formatIstTime(new Date()))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <span className="font-mono-tabular">
      {timeString} <span style={{color: 'var(--text-muted)'}}>IST</span>
    </span>
  )
}
