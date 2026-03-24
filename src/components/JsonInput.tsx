import React from 'react';

interface JsonInputProps {
  value: string;
  onChange: (val: string) => void;
  error: string | null;
}

const JsonInput: React.FC<JsonInputProps> = ({ value, onChange, error }) => {
  return (
    <div className="space-y-2">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder='[{"id": 1, "name": "John Doe", "email": "john@example.com"}]'
          className={`w-full h-48 p-4 rounded-xl font-mono text-sm bg-slate-100 dark:bg-slate-800 border-2 transition-all outline-none resize-none ${
            error 
              ? 'border-red-500/50 focus:border-red-500' 
              : 'border-slate-300 dark:border-slate-700 focus:border-primary-500'
          }`}
        />
        <div className="absolute top-3 right-3 px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
          JSON
        </div>
      </div>
      {error && (
        <p className="text-xs text-red-500 font-medium flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
};

export default JsonInput;
