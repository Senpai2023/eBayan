import { useState } from 'react'
import { MODULES } from '../modules'
import { inp, b, pri, gh, peso, cell, TAG } from '../ui'

export function Seal({ size = 44 }) {
  return (<img src="/eBayan.svg" alt="eBayan Logo" width={size} height={size} className="object-contain" />);
}
export function Modal({ title, onClose, children, wide }) {
  return (<div className="fixed inset-0 z-20 grid place-items-center bg-black/50 p-2 sm:p-4"><div className={'max-h-[calc(100dvh-1rem)] w-full overflow-y-auto rounded-2xl bg-white p-4 shadow-xl sm:max-h-[calc(100dvh-2rem)] sm:p-6 ' + (wide ? 'max-w-2xl' : 'max-w-lg')}><div className="mb-3 flex items-center"><h3 className="mr-auto text-base font-semibold sm:text-lg">{title}</h3><button onClick={onClose} className="text-slate-400 hover:text-slate-700" aria-label="Close">✕</button></div>{children}</div></div>);
}
