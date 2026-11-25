import { useState } from 'react'
import { MODULES } from '../modules'
import { inp, b, pri, gh, peso, cell, TAG } from '../ui'
import { Seal } from './Common'

export function Reports({ data }) {
  const [name, setName] = useState('residents'), [rows, setRows] = useState(null);
  const fields = MODULES[name].fields;
  const csv = () => {
    const e = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    const t = [fields.map(f => e(f[1])).join(','), ...rows.map(r => fields.map(f => e(r[f[0]])).join(','))].join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/csv' })); a.download = name + '-report.csv'; a.click();
  };
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        <select className={inp + ' w-full sm:w-64!'} value={name} onChange={e => { setName(e.target.value); setRows(null); }}>{Object.entries(MODULES).map(([k, m]) => <option key={k} value={k}>{m.label}</option>)}</select>
        <button className={pri} onClick={() => setRows(data[name].filter(r => !r.archived))}>Generate</button>
        {rows?.length > 0 && <><button className={gh} onClick={() => window.print()}>Print</button><button className={gh} onClick={csv}>Export CSV</button></>}
      </div>
      {rows && !rows.length && <p className="text-sm text-slate-500">No relevant records are available.</p>}
      {rows?.length > 0 && (<div className="print-area overflow-x-auto rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center gap-3 border-b-2 border-amber-500 pb-3"><Seal size={48} /><div><p className="font-semibold text-teal-900">Barangay Mahay · {MODULES[name].label} Report</p><p className="text-xs text-slate-500">{rows.length} record(s)</p></div></div>
        <table className="w-full text-left text-sm"><thead><tr className="border-b">{fields.map(f => <th key={f[0]} className="py-2 pr-3">{f[1]}</th>)}</tr></thead>
          <tbody>{rows.map(r => <tr key={r.id} className="border-b">{fields.map(f => <td key={f[0]} className="py-2 pr-3">{f[2] === 'number' ? peso(r[f[0]]) : r[f[0]]}</td>)}</tr>)}</tbody></table></div>)}
    </div>
  );
}
