import { useState } from 'react'
import { MODULES } from '../modules'
import { inp, b, pri, gh, peso, cell, TAG } from '../ui'

export function Dashboard({ data }) {
  const act = k => data[k].filter(r => !r.archived);
  const col = act('transactions').reduce((s, r) => s + (r.type === 'Disbursement' ? 0 : Number(r.amount || 0)), 0);
  const kpi = [['Residents', act('residents').length], ['Collections', peso(col)], ['Certificates issued', act('certificates').length], ['Open complaints', act('complaints').filter(r => r.status !== 'Settled').length], ['Pending permits', act('permits').filter(r => r.status === 'Pending').length]];
  const cs = ['Open', 'Under Mediation', 'Settled', 'Escalated'], tot = act('complaints').length || 1;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">{kpi.map(([l, v]) => <div key={l} className="rounded-xl border-t-4 border-amber-500 bg-white p-4 shadow-sm"><p className="break-words text-xl font-bold text-teal-800 sm:text-2xl">{v}</p><p className="text-sm text-slate-500">{l}</p></div>)}</div>
      <div className="rounded-xl bg-white p-5 shadow-sm"><h3 className="mb-3 font-semibold text-teal-900">Complaints by status</h3>
        {cs.map(s => { const c = act('complaints').filter(r => r.status === s).length; return <div key={s} className="mb-2"><div className="flex justify-between text-xs"><span>{s}</span><span>{c}</span></div><div className="h-2 rounded bg-slate-100"><div className="h-2 rounded bg-teal-600" style={{ width: (c / tot * 100) + '%' }} /></div></div>; })}</div>
    </div>
  );
}
