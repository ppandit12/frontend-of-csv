import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import JsonInput from './components/JsonInput';
import FileUpload from './components/FileUpload';
import PreviewTable from './components/PreviewTable';
import ExportControls from './components/ExportControls';
import { normalizeData, isValidJson } from './utils/jsonUtils';

const App: React.FC = () => {
  const [jsonData, setJsonData] = useState<string>('');
  const [parsedData, setParsedData] = useState<any[]>([]);
  const [normalizedData, setNormalizedData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [selectedFields, setSelectedFields] = useState<string[]>([]);
  const [filename, setFilename] = useState<string>('export');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleJsonChange = (value: string) => {
    setJsonData(value);
    if (!value.trim()) {
      setParsedData([]);
      setNormalizedData([]);
      setError(null);
      return;
    }

    if (isValidJson(value)) {
      try {
        const parsed = JSON.parse(value);
        const dataArray = Array.isArray(parsed) ? parsed : [parsed];
        setParsedData(dataArray);
        setError(null);
        
        // Normalize and flatten
        setLoading(true);
        setTimeout(() => {
          const normalized = normalizeData(dataArray);
          setNormalizedData(normalized);
          if (normalized.length > 0) {
            setSelectedFields(Object.keys(normalized[0]));
          }
          setLoading(false);
        }, 100);
      } catch (e: any) {
        setError('Failed to parse JSON: ' + e.message);
      }
    } else {
      setError('Invalid JSON format');
    }
  };

  const handleFileUpload = (content: string) => {
    handleJsonChange(content);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <main className="mt-8 space-y-8">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-sm">1</span>
                Input JSON Data
              </h2>
              <JsonInput value={jsonData} onChange={handleJsonChange} error={error} />
              <div className="flex items-center gap-4 py-2">
                <div className="flex-1 h-px bg-slate-300 dark:bg-slate-700"></div>
                <span className="text-sm text-slate-500 uppercase font-medium">OR</span>
                <div className="flex-1 h-px bg-slate-300 dark:bg-slate-700"></div>
              </div>
              <FileUpload onUpload={handleFileUpload} />
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-sm">2</span>
                Configuration & Export
              </h2>
              {normalizedData.length > 0 ? (
                <ExportControls 
                  data={normalizedData} 
                  selectedFields={selectedFields} 
                  setSelectedFields={setSelectedFields}
                  filename={filename}
                  setFilename={setFilename}
                />
              ) : (
                <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-100/50 dark:bg-slate-800/50 text-slate-500">
                  <p>Input JSON to see export options</p>
                </div>
              )}
            </div>
          </section>

          {loading && (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-500 font-medium">Processing large dataset...</p>
            </div>
          )}

          {!loading && normalizedData.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-sm">3</span>
                  Preview (First 50 Rows)
                </h2>
                <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold rounded-full">
                  {normalizedData.length} records found
                </span>
              </div>
              <PreviewTable data={normalizedData.slice(0, 50)} selectedFields={selectedFields} />
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
