export default function ProductSpecifications({ specifications = {} }) {
  const entries = Object.entries(specifications);
  if (entries.length === 0) return null;

  return (
    <div className="card-surface overflow-hidden">
      <table className="w-full text-sm">
        <caption className="sr-only">Technical specifications</caption>
        <tbody>
          {entries.map(([key, value], i) => (
            <tr
              key={key}
              className={i % 2 === 0 ? "bg-mist/60 dark:bg-slate-800/40" : ""}
            >
              <th
                scope="row"
                className="w-1/3 px-4 py-3 text-left font-medium text-slate align-top"
              >
                {key}
              </th>
              <td className="px-4 py-3 text-ink dark:text-white">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
