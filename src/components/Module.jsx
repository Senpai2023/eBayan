import { useState } from 'react'
import { MODULES } from '../modules'
import { inp, b, pri, gh, peso, cell, TAG } from '../ui'
import { Modal } from './Common'
import { Form } from './Form'
import { Certificate } from './Certificate'

export function Module({ name, rows, saveRow, toggleArchive }) {
  const { label, fields } = MODULES[name];
  const fk = fields.find(f => ['status', 'purok'].includes(f[0]));
  const [q, setQ] = useState(''), [st, setSt] = useState(''), [arch, setArch] = useState(false), [ed, setEd] = useState(null), [prev, setPrev] = useState(null);
  const shown = rows.filter(r => (arch ? r.archived === true : !r.archived) && (!st || r[fk[0]] === st) && fields.some(f => String(r[f[0]] ?? '').toLowerCase().includes(q.toLowerCase())));
  const save = async (f) => { const e = await saveRow(name, f); if (!e) setEd(null); return e; };
  return (
    <div>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <input className={inp + ' w-full sm:w-48!'} placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} />
        {fk && <select className={inp + ' w-full sm:w-40!'} value={st} onChange={e => setSt(e.target.value)}><option value="">All {fk[1].toLowerCase()}</option>{fk[4].map(s => <option key={s}>{s}</option>)}</select>}
        <div className="flex gap-2 sm:ml-auto"><button className={gh + ' flex-1 sm:flex-none'} onClick={() => setArch(!arch)}>{arch ? 'View active' : 'View archived'}</button>{!arch && <button className={pri + ' flex-1 sm:flex-none'} onClick={() => setEd({})}>+ Add</button>}</div>
      </div>
      {name === 'transactions' && <p className="mb-3 text-sm text-slate-600">Running total: <b className="text-teal-800">{peso(shown.reduce((s, r) => s + (r.type === 'Disbursement' ? -1 : 1) * Number(r.amount || 0), 0))}</b> (collections less disbursements)</p>}
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-teal-50 text-teal-900"><tr>{fields.map(f => <th key={f[0]} className="whitespace-nowrap px-4 py-3">{f[1]}</th>)}<th /></tr></thead>
          <tbody>
            {shown.map(r => (<tr key={r.id} className="border-t">{fields.map(f => <td key={f[0]} className="px-4 py-3">{cell(f, r)}</td>)}
              <td className="whitespace-nowrap px-4 py-3 text-right">
                {name === 'certificates' && <button className="mr-3 text-amber-700" onClick={() => setPrev(r)}>Preview</button>}
                {!r.archived && <button className="mr-3 text-teal-700" onClick={() => setEd(r)}>Edit</button>}
                <button className="text-slate-500" onClick={async () => {
                  const error = await toggleArchive(name, r)
                  if (error) window.alert(error)
                }}>{r.archived ? 'Restore' : 'Archive'}</button></td></tr>))}
            {!shown.length && <tr><td colSpan={fields.length + 1} className="px-4 py-8 text-center text-slate-500">No matching records found.</td></tr>}
          </tbody>
        </table>
      </div>
      {ed && <Form name={name} row={ed} rows={rows} onClose={() => setEd(null)} onSave={save} />}
      {prev && <Modal title="Certificate preview" wide onClose={() => setPrev(null)}><Certificate r={prev} /><div className="mt-4 text-right"><button className={pri} onClick={() => window.print()}>Print</button></div></Modal>}
    </div>
  );
}
