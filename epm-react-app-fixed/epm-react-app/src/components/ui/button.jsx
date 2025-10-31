import React from 'react'

export function Button({ variant='default', size='', className='', children, ...props }){
  const base = 'inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors'
  const variants = {
    default: 'bg-slate-900 text-white hover:opacity-90',
    outline: 'border border-slate-300 text-slate-800 hover:bg-slate-50',
  }
  const sizes = {
    sm: 'h-8 px-2',
    icon: 'h-9 w-9 p-0'
  }
  const v = variants[variant] || variants.default
  const s = sizes[size] || ''
  return <button className={`${base} ${v} ${s} ${className}`} {...props}>{children}</button>
}