import React, { useState } from 'react';

interface ExportControlsProps {
  data: any[];
  selectedFields: string[];
  setSelectedFields: (fields: string[]) => void;
  filename: string;
  setFilename: (name: string) => void;
}

const ExportControls: React.FC<ExportControlsProps> = ({
  data,
  selectedFields,
  setSelectedFields,
  filename,
  setFilename
}) => {
  const [exporting, setExporting] = useState<boolean>(false);
  const allFields = data.length > 0 ? Object.keys(data[0]) : [];

  const handleToggleField = (field: string) => {
    if (selectedFields.includes(field)) {
      setSelectedFields(selectedFields.filter(f => f !== field));
    } else {
      setSelectedFields([...selectedFields, field]);
    }
  };

  const handleExport = async (type: 'excel' | 'csv') => {
    setExporting(true);
    try {
      // Filter data to only include selected fields
      const filteredData = data.map(row => {
        const newRow: any = {};
        selectedFields.forEach(field => {
          newRow[field] = row[field];
        });
        return newRow;
      });

      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
      const response = await fetch(`${baseUrl}/convert${type === 'csv' ? '-csv' : ''}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: filteredData,
          filename: filename || 'export'
        }),
      });

      if (!response.ok) {
        throw new Error('Export failed');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${filename || 'export'}.${type === 'excel' ? 'xlsx' : 'csv'}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export error:', error);
      const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
      alert(`An error occurred during export. Make sure the backend server is running on ${baseUrl}.`);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl shadow-slate-200/50 dark:shadow-none space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-500 uppercase tracking-wide">Filename</label>
        <div className="relative">
          <input
            type="text"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 outline-none focus:border-primary-500 transition-all font-medium"
            placeholder="export"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-semibold">.xlsx / .csv</span>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-slate-500 uppercase tracking-wide flex justify-between">
          Select Fields
          <span className="text-[10px] lowercase font-normal italic">({selectedFields.length} of {allFields.length})</span>
        </label>
        <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-2 border-2 border-slate-100 dark:border-slate-700/50 rounded-xl bg-slate-50/50 dark:bg-slate-900/30">
          {allFields.map(field => (
            <button
              key={field}
              onClick={() => handleToggleField(field)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedFields.includes(field)
                  ? 'bg-primary-500 text-white shadow-md shadow-primary-500/30'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-600'
              }`}
            >
              {field}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-2">
        <button
          onClick={() => handleExport('excel')}
          disabled={exporting || selectedFields.length === 0}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-500/20 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
        >
          {exporting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Excel (.xlsx)
            </>
          )}
        </button>

        <button
          onClick={() => handleExport('csv')}
          disabled={exporting || selectedFields.length === 0}
          className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-slate-900/20 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
        >
          {exporting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
              CSV (.csv)
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ExportControls;
