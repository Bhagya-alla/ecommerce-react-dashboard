import React, { useEffect } from 'react'

interface LiveRegionProps {
  message: string
  politeness?: 'polite' | 'assertive'
  clearAfter?: number
}

/**
 * Accessible live region for dynamic content announcements
 * Used for screen readers to announce updates
 */
export default function LiveRegion({ message, politeness = 'polite', clearAfter = 3000 }: LiveRegionProps) {
  const [currentMessage, setCurrentMessage] = React.useState(message)

  useEffect(() => {
    setCurrentMessage(message)
    if (clearAfter && message) {
      const timer = setTimeout(() => setCurrentMessage(''), clearAfter)
      return () => clearTimeout(timer)
    }
  }, [message, clearAfter])

  return (
    <div
      role="status"
      aria-live={politeness}
      aria-atomic="true"
      className="visually-hidden"
    >
      {currentMessage}
    </div>
  )
}
