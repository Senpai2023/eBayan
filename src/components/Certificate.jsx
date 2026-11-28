import { Seal } from './Common';

export function Certificate({ r }) {
  return (
    <div className="print-area mx-auto max-w-2xl rounded-lg border-4 border-double border-teal-800 bg-white p-10 text-center text-slate-800 shadow-sm">
      {/* Header */}
      <div className="flex justify-center">
        <Seal size={64} />
      </div>
      <p className="mt-2 text-xs uppercase tracking-wider text-slate-600">
        Republic of the Philippines
      </p>
      <p className="text-xs text-slate-600">City of Butuan</p>
      <p className="mt-0.5 text-base font-bold tracking-wide text-slate-900">
        BARANGAY MAHAY
      </p>
      <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
        Office of the Punong Barangay
      </p>

      <div className="mx-auto my-4 h-1 w-24 rounded-full bg-amber-500" />

      {/* Title */}
      <h3 className="my-6 text-2xl font-bold uppercase tracking-widest text-teal-900">
        {r.type}
      </h3>

      {/* Body */}
      <div className="space-y-4 text-left text-sm leading-relaxed">
        <p className="font-semibold tracking-wide">TO WHOM IT MAY CONCERN:</p>

        <p className="indent-8 leading-7">
          This is to certify that{' '}
          <span className="font-bold uppercase underline decoration-slate-400 underline-offset-4">
            {r.resident_name}
          </span>{' '}
          is a bona fide resident of Barangay Mahay, Butuan City, and is known
          to be of good moral character and standing in the community.
        </p>

        <p className="indent-8 leading-7">
          This certification is issued upon the request of the interested party
          for{' '}
          <span className="font-semibold">
            {r.purpose || 'whatever legal purpose it may serve'}
          </span>
          .
        </p>
      </div>

      {/* Metadata & Official Details */}
      <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200 pt-4 text-left text-xs text-slate-600 sm:flex-row">
        <div>
          <p>
            <span className="font-semibold text-slate-700">Date Issued:</span>{' '}
            {r.record_date}
          </p>
          <p>
            <span className="font-semibold text-slate-700">Control No.:</span>{' '}
            {r.code}
          </p>
        </div>

        {(r.or_number || r.purok_clearance) && (
          <div className="sm:text-right">
            {r.purok_clearance && (
              <p>
                <span className="font-semibold text-slate-700">Purok Clearance:</span>{' '}
                {r.purok_clearance}
              </p>
            )}
            {r.or_number && (
              <p>
                <span className="font-semibold text-slate-700">O.R. No.:</span>{' '}
                {r.or_number}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Signatory */}
      <div className="mt-14 flex justify-end">
        <div className="w-56 text-center">
          <p className="text-sm font-bold uppercase text-slate-900">
            HON. MARILYN C. BURDEOS
          </p>
          <div className="mt-1 border-t border-slate-700 pt-1 text-xs font-medium text-slate-600">
            Punong Barangay
          </div>
        </div>
      </div>
    </div>
  );
}