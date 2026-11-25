
import { useState } from 'react'
import { Modal } from './Common'

export function Login({ onLogin }) {
  const [guide, setGuide] = useState(false)

  const tiles = [
    { icon: '♙', title: 'Manage', sub: 'Resident Registry' },
    { icon: '▤', title: 'Issue Clearances &', sub: 'Local Permits' },
    { icon: '▥', title: 'View Ledger &', sub: 'Official Reports' },
  ]

  return (
    <main className="relative flex min-h-screen min-h-[100dvh] flex-col overflow-x-hidden bg-slate-100">

      {/* Background photo + overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/barangay-bg.png')" }}
      />
      <div className="absolute inset-0 bg-white/65 backdrop-blur-[1px]" />

      {/* Header */}
      <header className="relative z-10 border-b-4 border-amber-500 bg-teal-950 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-3 lg:px-12">
          <img src="/eBayan.svg" alt="eBayan Logo" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
          <div className="leading-tight">
            <p className="text-lg font-bold sm:text-xl">eBayan</p>
            <p className="text-xs text-teal-100 sm:text-sm">Barangay Mahay Records and Services</p>
          </div>
        </div>
      </header>

      {/* Main layout */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center gap-4 px-4 py-5 sm:px-6 sm:py-8 lg:flex-row lg:justify-between lg:gap-10 lg:px-12 lg:py-4 xl:gap-16">

        {/* LEFT SIDE */}
        <section className="w-full max-w-2xl text-teal-950">

          {/* Logo */}
          <img
            src="/eBayan.svg"
            alt="eBayan Logo"
            className="mb-3 h-20 w-20 object-contain sm:h-24 sm:w-24 lg:h-28 lg:w-28"
          />

          <p className="text-lg font-medium sm:text-xl">
            Welcome to
          </p>

          <h1 className="mt-1 text-2xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            eBayan Barangay Portal
          </h1>

          <div className="mt-3 h-1.5 w-28 rounded-full bg-amber-500" />

          <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
            Centralized Community Records &amp; Services for Barangay Mahay.
          </p>

          {/* Feature cards */}
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {tiles.map((tile) => (
              <div
                key={tile.title}
                className="flex items-center gap-3 rounded-xl bg-teal-900 px-4 py-4 text-white shadow-lg"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-xl text-teal-900">
                  {tile.icon}
                </div>
                <div className="text-sm font-semibold leading-snug">
                  <p>{tile.title}</p>
                  <p>{tile.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RIGHT SIDE - LOGIN CARD */}
        <section className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/60 bg-white/95 shadow-2xl">

          <div className="p-5 sm:p-6">

            {/* Login heading */}
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-900 text-2xl text-white">
                ♙
              </div>
              <div>
                <h2 className="text-2xl font-bold text-teal-950 sm:text-3xl">
                  Personnel Login
                </h2>
                <p className="text-sm text-slate-500 sm:text-base">
                  Authorized personnel access only
                </p>
              </div>
            </div>

            <div className="my-6 h-px bg-slate-200" />

            {/* Authorization notice */}
            <div className="flex gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500 text-lg font-bold text-white">
                !
              </span>
              <p className="text-sm leading-relaxed text-amber-900 sm:text-base">
                Authorized barangay personnel only. Sign in with your verified Google account to access and manage barangay records.
              </p>
            </div>

            {/* Google Login */}
            <button
              onClick={onLogin}
              className="mt-6 flex w-full items-center justify-center gap-4 rounded-xl border border-slate-300 bg-teal-950 px-5 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-teal-800 sm:text-lg"
            >
              <span className="rounded-full bg-white px-1.5 py-0.5 text-xl font-bold text-blue-600">
                G
              </span>
              Sign in with Google Account
            </button>

            {/* Office Guide */}
            <div className="mt-7 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-semibold tracking-widest text-slate-500">
                eBayan · Barangay Mahay
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="mt-6 text-center text-sm text-amber-800 sm:text-base">
              Need account access?{' '}
              <button
                onClick={() => setGuide(true)}
                className="font-semibold underline underline-offset-4 hover:text-amber-600"
              >
                View Office Guide
              </button>
            </p>
          </div>

          {/* Bottom teal and gold accent */}
          <div className="relative h-5 bg-teal-950">
            <div className="absolute -top-2 h-3 w-full -skew-y-1 bg-amber-500" />
          </div>
        </section>
      </div>

      {/* Office Guide Modal */}
      {guide && (
        <Modal title="Office Guide" onClose={() => setGuide(false)}>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
            <li>Sign in with your authorized Google account.</li>
            <li>Use the sidebar to open a records module.</li>
            <li>Archive records instead of deleting them.</li>
            <li>Generate and print reports under Reports.</li>
            <li>Contact the Barangay Official if you need account access.</li>
          </ul>
        </Modal>
      )}

      {/* Footer */}
      <footer className="relative z-10 bg-teal-950 text-center text-xs text-teal-100 sm:text-sm">
        <div className="mx-auto max-w-7xl px-6 py-3 lg:px-12">
          <p>eBayan · Barangay Mahay · Authorized Personnel Portal</p>
        </div>
      </footer>
    </main>
  )
}
