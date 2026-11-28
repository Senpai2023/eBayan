import { useState } from 'react'
import { MODULES } from '../modules'
import { inp, b, pri, gh, peso, cell, TAG } from '../ui'
import { Modal } from './Common'

export function Form({ name, row, rows, onClose, onSave }) {
  const { fields } = MODULES[name];
  const [f, setF] = useState(row), [err, setErr] = useState('');
  const save = async (e) => {
    e.preventDefault();
    const m = fields.find(x => x[3] && !String(f[x[0]] ?? '').trim());
    if (m) return setErr(m[1] + ' is required.');
    const key = fields[0][0];
    const value = String(f[key] ?? '').trim();
    if (rows.some(r => r.id !== f.id && String(r[key] ?? r.code ?? '').toLowerCase() === value.toLowerCase())) return setErr('A record with this ' + fields[0][1].toLowerCase() + ' already exists.');
    const m2 = await onSave({ ...f, [key]: value }); if (m2) setErr(m2);
  };
  return (
    <Modal title={(f.id ? 'Update' : 'Add') + ' record'} onClose={onClose}>
      <form onSubmit={save} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
        {fields.map(([k, l, t, r, o]) => (<label key={k} className="block text-sm">{l}{r && <span className="text-red-500"> *</span>}
          {t === 'select' ? <select className={inp} value={f[k] ?? ''} onChange={x => setF({ ...f, [k]: x.target.value })}><option value="">Select…</option>{o.map(v => <option key={v}>{v}</option>)}</select>
            : <input className={inp} type={t} value={f[k] ?? ''} onChange={x => setF({ ...f, [k]: x.target.value })} />}</label>))}
        </div>
        {err && <p className="text-sm text-red-600">{err}</p>}
        <div className="flex justify-end gap-2"><button type="button" className={gh} onClick={onClose}>Cancel</button><button className={pri}>Save</button></div>
      </form>
    </Modal>
  );
}
