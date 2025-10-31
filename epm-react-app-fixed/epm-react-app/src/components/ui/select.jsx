import React, { Children, isValidElement } from 'react'

export function Select({ value, onValueChange, children }){
  let placeholder = ''
  const items = []

  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return
    if (child.type && (child.type.displayName === 'SelectTrigger')){
      // Find SelectValue inside trigger to get placeholder
      Children.forEach(child.props.children, (grand) => {
        if (!isValidElement(grand)) return
        if (grand.type && grand.type.displayName === 'SelectValue'){
          placeholder = grand.props.placeholder || ''
        }
      })
    }
    if (child.type && (child.type.displayName === 'SelectContent')){
      Children.forEach(child.props.children, (opt) => {
        if (!isValidElement(opt)) return
        if (opt.type && opt.type.displayName === 'SelectItem'){
          items.push({ value: opt.props.value, label: opt.props.children })
        }
      })
    }
  })

  return (
    <select
      className="h-9 w-full rounded-md border border-slate-300 bg-white px-3 text-sm"
      value={value ?? ''}
      onChange={(e)=>onValueChange(e.target.value)}
    >
      {placeholder && <option value="" disabled hidden>{placeholder}</option>}
      {items.map((it) => <option key={it.value} value={it.value}>{it.label}</option>)}
    </select>
  )
}

function wrap(name){ const C = ({ children }) => <>{children}</>; C.displayName = name; return C; }

export const SelectTrigger = wrap('SelectTrigger')
export const SelectValue = wrap('SelectValue')
export const SelectContent = wrap('SelectContent')
export function SelectItem({ value, children }){ return <option value={value}>{children}</option> }
SelectItem.displayName = 'SelectItem'