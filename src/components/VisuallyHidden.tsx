import React from 'react'

/**
 * Visually hidden component for screen reader only content
 * Follows a11y best practices
 */
export default function VisuallyHidden({ children }: { children: React.ReactNode }) {
  return (
    <span className="visually-hidden">
      {children}
    </span>
  )
}
