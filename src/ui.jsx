export const peso = v => '₱' + Number(v || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 });
export const inp = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600';
export const b = 'rounded-lg px-3 py-2 text-sm font-medium';
export const pri = b + ' bg-teal-800 text-white hover:bg-teal-900';
export const gh = b + ' border border-slate-300 bg-white hover:bg-slate-100';
export const TAG = { Open:'bg-amber-100 text-amber-800','Under Mediation':'bg-sky-100 text-sky-800',Settled:'bg-teal-100 text-teal-800',Escalated:'bg-red-100 text-red-700',Pending:'bg-amber-100 text-amber-800',Approved:'bg-teal-100 text-teal-800',Expired:'bg-red-100 text-red-700',Registered:'bg-teal-100 text-teal-800','Not registered':'bg-slate-100 text-slate-600' };
export const cell = (f, r) => TAG[r[f[0]]] && f[2] === 'select' && ['status','voter'].includes(f[0])
  ? <span className={'rounded-full px-2 py-0.5 text-xs font-medium ' + TAG[r[f[0]]]}>{r[f[0]]}</span>
  : f[2] === 'number'
    ? peso(r[f[0]])
    : f[2] === 'date' && r[f[0]]
      ? new Date(r[f[0]] + 'T00:00:00').toLocaleDateString('en-PH')
      : r[f[0]];
