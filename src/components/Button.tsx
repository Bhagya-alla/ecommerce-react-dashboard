
import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'ghost' }
export default function Button({ variant='primary', className='', children, ...rest }: Props) {
  return (
    <button className={`btn btn--${variant} ${className}`} {...rest}>{children}</button>
  )
}
