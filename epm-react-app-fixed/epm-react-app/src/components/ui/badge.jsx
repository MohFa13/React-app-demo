import React from 'react'

export function Badge({ variant='default', className='', children }){
  const base = 'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium'
  const variants = {
    default: 'bg-slate-200 text-slate-800',
    outline: 'border border-slate-300 text-slate-700'
  }
  return <span className={`${base} ${variants[variant]||variants.default} ${className}`}>{children}</span>
}