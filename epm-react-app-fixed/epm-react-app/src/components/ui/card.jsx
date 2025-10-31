import React from 'react'

export function Card({ className='', style={}, children }){
  return <div className={`border bg-white shadow-sm ${className}`} style={style}>{children}</div>
}

export function CardContent({ className='', children }){
  return <div className={className}>{children}</div>
}