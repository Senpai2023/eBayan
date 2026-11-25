import { useState } from 'react'
import { MODULES } from '../modules'
import { inp, b, pri, gh, peso, cell, TAG } from '../ui'
import { Seal } from './Common'

export function Certificate({ r }) {
  return (
    <div className="print-area rounded-lg border-4 border-double border-teal-800 bg-white p-8 text-center">
      <div className="flex justify-center"><Seal size={64} /></div>
      <p className="mt-2 text-xs">Republic of the Philippines</p>
      <p className="font-semibold">BARANGAY MAHAY</p><p className="text-xs">OFFICE OF THE PUNONG BARANGAY</p>
      <div className="mx-auto my-3 h-1 w-24 bg-amber-500" />
      <h3 className="text-xl font-bold uppercase text-teal-900">{r.type}</h3>
      <p className="mt-5 text-left text-sm leading-7">TO WHOM IT MAY CONCERN: This is to certify that <b>{r.resident_name}</b> is a bona fide resident of Barangay Mahay and is known to be of good standing in the community. This certification is issued upon request for <b>{r.purpose || 'whatever legal purpose it may serve'}</b>.</p>
      <p className="mt-4 text-left text-sm">Issued on {r.record_date}. Control No. {r.code}</p>
      <div className="mt-10 ml-auto w-48 border-t border-slate-700 pt-1 text-sm">Punong Barangay</div>
    </div>
  );
}
