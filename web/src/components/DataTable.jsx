import { SearchX } from "lucide-react";

export default function DataTable({ columns, rows, loading, emptyMessage = "No records found." }) {
  if (loading) {
    return <div className="table-state"><span className="spinner" /> Loading records…</div>;
  }
  if (!rows.length) {
    return (
      <div className="table-state empty-state">
        <SearchX size={25} />
        <span>{emptyMessage}</span>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.__rowKey ?? index}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render ? column.render(row) : (row[column.key] ?? "Not provided")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
