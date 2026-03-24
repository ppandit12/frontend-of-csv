import React from 'react';

interface PreviewTableProps {
  data: any[];
  selectedFields: string[];
}

const PreviewTable: React.FC<PreviewTableProps> = ({ data, selectedFields }) => {
  if (data.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
      <div className="overflow-x-auto max-h-[500px]">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 z-10">
            <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-300 dark:border-slate-700">
              {selectedFields.map((field) => (
                <th key={field} className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                  {field}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {data.map((row, i) => (
              <tr key={i} className="hover:bg-primary-50/50 dark:hover:bg-primary-900/10 transition-colors">
                {selectedFields.map((field) => (
                  <td key={field} className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap overflow-hidden text-ellipsis max-w-[200px]">
                    {String(row[field] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PreviewTable;
