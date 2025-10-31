import React from 'react'

export function Textarea({ rows=3, ...props }){
  return <textarea rows={rows} {...props} className={`w-full rounded-md border border-slate-300 px-3 py-2 text-sm ${props.className||''}`} />
}