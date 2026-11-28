import { useState } from 'react'
import { MODULES } from '../modules'
import { inp, b, pri, gh, peso, cell, TAG } from '../ui'
import { Modal } from './Common'
import { Form } from './Form'
import { Certificate } from './Certificate'

const parseCSV = (text) => {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;

  text = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (char === '"') {
      if (quoted && text[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (char === ',' && !quoted) {
      row.push(field.trim());
      field = '';
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && text[i + 1] === '\n') i++;
      row.push(field.trim());

      if (row.some((value) => value !== '')) rows.push(row);

      row = [];
      field = '';
    } else {
      field += char;
    }
  }

  if (field !== '' || row.length) {
    row.push(field.trim());
    if (row.some((value) => value !== '')) rows.push(row);
  }

  return rows;
};

const parseResidentCSV = (rows) => {
  if (!rows.length) return [];

  const aliases = {
    resident_code: ['resident_code', 'resident code', 'code', 'id_number'],
    first_name: ['first_name', 'first name', 'firstname'],
    middle_name: ['middle_name', 'middle name', 'middlename'],
    last_name: ['last_name', 'last name', 'lastname'],
    birth_date: ['birth_date', 'birth date', 'birthdate', 'date_of_birth'],
    sex: ['sex', 'gender'],
    civil_status: ['civil_status', 'civil status', 'civilstatus'],
    purok: ['purok'],
    occupation: ['occupation'],
    voter_status: ['voter_status', 'voter status', 'voterstatus'],
    contact_number: ['contact_number', 'contact no.', 'contact no', 'contact'],
  };

  const headers = rows[0].map((header) =>
    String(header).trim().toLowerCase().replace(/\u00a0/g, ' ')
  );

  const columns = {};

  Object.entries(aliases).forEach(([field, names]) => {
    columns[field] = headers.findIndex((header) => names.includes(header));
  });

  return rows.slice(1).map((values) =>
    Object.fromEntries(
      Object.entries(columns).map(([field, index]) => [
        field,
        index >= 0 ? values[index]?.trim() || '' : '',
      ])
    )
  );
};

const normalizeBirthDate = (value) => {
  const date = String(value || '').trim();
  const parts = date.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);

  return parts
    ? `${parts[3]}-${parts[2].padStart(2, '0')}-${parts[1].padStart(2, '0')}`
    : date;
};

export function Module({ name, rows, saveRow, toggleArchive }) {
  const { label, fields } = MODULES[name];
  const fk = fields.find((field) =>
    ['status', 'purok'].includes(field[0])
  );

  const [q, setQ] = useState('');
  const [st, setSt] = useState('');
  const [arch, setArch] = useState(false);
  const [ed, setEd] = useState(null);
  const [prev, setPrev] = useState(null);
  const [importing, setImporting] = useState(false);

  const shown = rows.filter((row) =>
    (arch ? row.archived === true : !row.archived) &&
    (!st || row[fk[0]] === st) &&
    fields.some((field) =>
      String(row[field[0]] ?? '')
        .toLowerCase()
        .includes(q.toLowerCase())
    )
  );

  const save = async (form) => {
    const error = await saveRow(name, form);
    if (!error) setEd(null);
    return error;
  };

  const importCSV = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    setImporting(true);

    try {
      const imported = parseResidentCSV(parseCSV(await file.text()));

      if (!imported.length) {
        window.alert('The CSV file contains no resident records.');
        return;
      }

      const codes = new Set(
        rows
          .map((row) =>
            String(row.resident_code ?? row.code ?? '').trim().toLowerCase()
          )
          .filter(Boolean)
      );

      let added = 0;
      const errors = [];

      for (let i = 0; i < imported.length; i++) {
        const record = imported[i];
        const line = i + 2;

        const required = [
          'resident_code',
          'first_name',
          'last_name',
          'birth_date',
          'sex',
          'civil_status',
          'purok',
        ];

        const missing = required.filter((field) => !record[field]);

        if (missing.length) {
          errors.push(`Row ${line}: missing ${missing.join(', ')}`);
          continue;
        }

        if (codes.has(record.resident_code.toLowerCase())) {
          errors.push(
            `Row ${line}: resident code ${record.resident_code} already exists`
          );
          continue;
        }

        if (!['Male', 'Female'].includes(record.sex)) {
          errors.push(`Row ${line}: sex must be Male or Female`);
          continue;
        }

        if (![
          'Single',
          'Married',
          'Widowed',
          'Separated',
          'Divorced',
        ].includes(record.civil_status)) {
          errors.push(`Row ${line}: invalid civil status`);
          continue;
        }

        if (![
          'Purok 1',
          'Purok 2',
          'Purok 3',
          'Purok 4',
          'Purok 5',
        ].includes(record.purok)) {
          errors.push(`Row ${line}: purok must be Purok 1 to Purok 5`);
          continue;
        }

        const payload = {
          ...record,
          birth_date: normalizeBirthDate(record.birth_date),
          voter_status: record.voter_status || 'Not registered',
        };

        const error = await saveRow(name, payload);

        if (error) {
          errors.push(`Row ${line}: ${error}`);
        } else {
          codes.add(record.resident_code.toLowerCase());
          added++;
        }
      }

      const summary = `${added} resident${added === 1 ? '' : 's'} imported.`;

      window.alert(
        errors.length
          ? `${summary}\n\nSkipped:\n${errors.join('\n')}`
          : summary
      );
    } catch (error) {
      window.alert(
        `Could not import CSV: ${error.message || 'Unknown error'}`
      );
    } finally {
      setImporting(false);
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <input
          className={inp + ' w-full sm:w-48!'}
          placeholder="Search…"
          value={q}
          onChange={(event) => setQ(event.target.value)}
        />

        {fk && (
          <select
            className={inp + ' w-full sm:w-40!'}
            value={st}
            onChange={(event) => setSt(event.target.value)}
          >
            <option value="">All {fk[1].toLowerCase()}</option>
            {fk[4].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        )}

        <div className="flex gap-2 sm:ml-auto">
          {name === 'residents' && !arch && (
            <>
              <input
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                id="resident-csv-input"
                onChange={importCSV}
              />
              <button
                type="button"
                className={gh + ' flex-1 sm:flex-none'}
                disabled={importing}
                onClick={() =>
                  document.getElementById('resident-csv-input')?.click()
                }
              >
                {importing ? 'Importing…' : 'Import CSV'}
              </button>
            </>
          )}

          <button
            className={gh + ' flex-1 sm:flex-none'}
            onClick={() => setArch(!arch)}
          >
            {arch ? 'View active' : 'View archived'}
          </button>

          {!arch && (
            <button
              className={pri + ' flex-1 sm:flex-none'}
              onClick={() => setEd({})}
            >
              + Add
            </button>
          )}
        </div>
      </div>

      {name === 'transactions' && (
        <p className="mb-3 text-sm text-slate-600">
          Running total:{' '}
          <b className="text-teal-800">
            {peso(
              shown.reduce(
                (sum, row) =>
                  sum +
                  (row.type === 'Disbursement' ? -1 : 1) *
                    Number(row.amount || 0),
                0
              )
            )}
          </b>{' '}
          (collections less disbursements)
        </p>
      )}

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-teal-50 text-teal-900">
            <tr>
              {fields.map((field) => (
                <th key={field[0]} className="whitespace-nowrap px-4 py-3">
                  {field[1]}
                </th>
              ))}
              <th />
            </tr>
          </thead>

          <tbody>
            {shown.map((row) => (
              <tr key={row.id} className="border-t">
                {fields.map((field) => (
                  <td key={field[0]} className="px-4 py-3">
                    {cell(field, row)}
                  </td>
                ))}

                <td className="whitespace-nowrap px-4 py-3 text-right">
                  {name === 'certificates' && (
                    <button
                      className="mr-3 text-amber-700"
                      onClick={() => setPrev(row)}
                    >
                      Preview
                    </button>
                  )}

                  {!row.archived && (
                    <button
                      className="mr-3 text-teal-700"
                      onClick={() => setEd(row)}
                    >
                      Edit
                    </button>
                  )}

                  <button
                    className="text-slate-500"
                    onClick={async () => {
                      const error = await toggleArchive(name, row);
                      if (error) window.alert(error);
                    }}
                  >
                    {row.archived ? 'Restore' : 'Archive'}
                  </button>
                </td>
              </tr>
            ))}

            {!shown.length && (
              <tr>
                <td
                  colSpan={fields.length + 1}
                  className="px-4 py-8 text-center text-slate-500"
                >
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {ed && (
        <Form
          name={name}
          row={ed}
          rows={rows}
          onClose={() => setEd(null)}
          onSave={save}
        />
      )}

      {prev && (
        <Modal
          title="Certificate preview"
          wide
          onClose={() => setPrev(null)}
        >
          <Certificate r={prev} />

          <div className="mt-4 text-right">
            <button
              className={pri}
              onClick={() => window.print()}
            >
              Print
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}