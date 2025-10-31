import React from 'react'

export function Switch({ checked=false, onCheckedChange=()=>{} }){
  return (
    <label className="inline-flex cursor-pointer items-center">
      <input type="checkbox" className="sr-only peer" checked={checked} onChange={e=>onCheckedChange(e.target.checked)} />
      <div className="h-5 w-9 rounded-full bg-slate-300 peer-checked:bg-emerald-500 relative transition-colors">
        <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-4"></div>
      </div>
    </label>
  )
}