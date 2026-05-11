interface Row {
  feature: string;
  nexagpt: string | boolean;
  competitor: string | boolean;
  competitorName?: string;
}

function Cell({ val }: { val: string | boolean }) {
  if (val === true) return <span className="text-emerald-600 font-semibold">✓ Yes</span>;
  if (val === false) return <span className="text-red-400">✗ No</span>;
  return <span className="text-gray-700">{val}</span>;
}

export default function ComparisonTable({ rows, competitor = 'SiteGPT' }: { rows: Row[]; competitor?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th className="text-left px-6 py-4 font-semibold text-gray-600 w-1/3">Feature</th>
            <th className="px-6 py-4 font-bold text-primary text-center bg-indigo-50">NexaGPT</th>
            <th className="px-6 py-4 font-semibold text-gray-600 text-center">{competitor}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.feature} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="px-6 py-4 font-medium text-gray-900 border-b border-gray-100">{row.feature}</td>
              <td className="px-6 py-4 text-center border-b border-gray-100 bg-indigo-50/40">
                <Cell val={row.nexagpt} />
              </td>
              <td className="px-6 py-4 text-center border-b border-gray-100">
                <Cell val={row.competitor} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
