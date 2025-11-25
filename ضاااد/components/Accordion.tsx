'use client'
import { useState } from 'react'

export default function Accordion({ title, children, actionPoint }: any) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border rounded p-4 bg-white/3">
      <button onClick={() => setOpen((s) => !s)} className="w-full text-right flex justify-between items-center">
        <div>
          <h3 className="font-semibold">{title}</h3>
          {actionPoint && <div className="text-sm text-brand-accent">نقطة عمل: {actionPoint}</div>}
        </div>
        <div className="mr-2">{open ? '▲' : '▼'}</div>
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  )
}
