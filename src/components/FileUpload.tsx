import React, { useCallback } from 'react';

interface FileUploadProps {
  onUpload: (content: string) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      readFile(file);
    }
  };

  const readFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      onUpload(content);
    };
    reader.readAsText(file);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/json") {
      readFile(file);
    }
  }, [onUpload]);

  return (
    <div 
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      className="group relative flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl bg-slate-100/30 dark:bg-slate-800/20 hover:border-primary-500/50 dark:hover:border-primary-500/50 hover:bg-primary-50/10 transition-all cursor-pointer"
    >
      <input
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-500/20 transition-all">
        <svg className="w-6 h-6 text-slate-500 group-hover:text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
      </div>
      <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400">
        Drag and drop your .json file here or <span className="text-primary-500">browse</span>
      </p>
      <p className="text-xs text-slate-500 mt-1">Supports JSON files up to 50MB</p>
    </div>
  );
};

export default FileUpload;
