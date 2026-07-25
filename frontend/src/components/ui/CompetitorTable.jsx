function CompetitorTable({ competitors }) {
  if (competitors.length === 0) return null;

  return (
    <div className="mt-10">

      <h2 className="text-3xl font-bold mb-6 text-cyan-400">
        🏆 Competitor Comparison
      </h2>

      <div className="overflow-x-auto rounded-3xl shadow-xl">

        <table className="w-full bg-slate-900">

          <thead>

            <tr className="bg-cyan-600">

              <th className="p-4 text-left">Feature</th>
              <th className="p-4 text-left">Your Business</th>
              <th className="p-4 text-left">Competitor A</th>
              <th className="p-4 text-left">Competitor B</th>

            </tr>

          </thead>

          <tbody>

            {competitors.map((item, index) => (

              <tr
                key={index}
                className="border-b border-slate-700 hover:bg-slate-800"
              >

                <td className="p-4 font-semibold">
                  {item.feature}
                </td>

                <td className="p-4">
                  {item.you}
                </td>

                <td className="p-4">
                  {item.a}
                </td>

                <td className="p-4">
                  {item.b}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default CompetitorTable;