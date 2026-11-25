import { useState } from 'react'
import { MODULES } from '../modules'
import { inp, b, pri, gh, peso, cell, TAG } from '../ui'

export function Search({ data }) {
  const [q, setQ] = useState(''), [tab, setTab] = useState('all');
  const t0 = performance.now();
  const hits = q.trim() ? Object.entries(MODULES).flatMap(([k, m]) => (tab === 'all' || tab === k) ? data[k].filter(r => !r.archived && m.fields.some(f => String(r[f[0]] ?? '').toLowerCase().includes(q.toLowerCase()))).map(r => ({ k, r, m })) : []) : [];
  const ms = (performance.now() - t0).toFixed(1);
  return (
    <div>
      <input className={inp + ' mb-3'} placeholder="Search by ID, name, purok, control number or keyword…" value={q} onChange={e => setQ(e.target.value)} />
      <div className="mb-3 flex flex-wrap gap-2">{[['all', 'All'], ...Object.entries(MODULES).map(([k, m]) => [k, m.label])].map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={'rounded-full px-3 py-1 text-sm ' + (tab === k ? 'bg-teal-800 text-white' : 'bg-white text-slate-600 border')}>{l}</button>)}</div>
      {q.trim() && <p className="mb-2 text-xs text-slate-500">{hits.length} result(s) in {ms} ms</p>}
      <div className="space-y-2">{hits.map(({ k, r, m }) => <div key={k + r.id} className="rounded-xl bg-white p-3 text-sm shadow-sm"><span className="mr-2 rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800">{m.label}</span><b>{r.code}</b> · {r.full_name || r.resident_name || r.applicant || r.complainant}</div>)}
        {q.trim() && !hits.length && <p className="text-sm text-slate-500">No matching records found.</p>}</div>
    </div>
  );
}
