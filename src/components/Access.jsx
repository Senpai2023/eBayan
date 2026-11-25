import { inp } from '../ui'

export function Access({ users, updateUser }) {
  const up = async (id, p) => {
    const error = await updateUser(id, p)
    if (error) window.alert(error)
  }
  return (
    <div className="-mx-3 overflow-x-auto rounded-xl bg-white shadow-sm sm:mx-0"><table className="w-full min-w-620px text-left text-sm">
      <thead className="bg-teal-50 text-teal-900"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Status</th></tr></thead>
      <tbody>{users.map(u => {
        const isActive = u.status === 'active'
        return <tr key={u.id} className="border-t">
          <td className="px-4 py-3">{u.display_name || u.full_name || u.email}</td>
          <td className="px-4 py-3">{u.email}</td>
          <td className="px-4 py-3"><select className={inp + ' w-36!'} value={u.role} onChange={e => up(u.id, { role: e.target.value })}><option value="official">Official</option><option value="staff">Staff</option><option value="personnel">Personnel</option></select></td>
          <td className="px-4 py-3"><button onClick={() => up(u.id, { status: isActive ? 'suspended' : 'active' })} className={'rounded-full px-3 py-1 text-xs font-medium ' + (isActive ? 'bg-teal-100 text-teal-800' : 'bg-red-100 text-red-700')}>{isActive ? 'Active' : 'Suspended'}</button></td>
        </tr>
      })}</tbody></table></div>
  );
}
