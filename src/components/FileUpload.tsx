import React, { useRef, useState } from 'react';
import { UploadCloud, CheckCircle2, AlertCircle } from 'lucide-react';
import { adminService } from '../services/adminService';

interface FileUploadProps {
  label: string;
  folder: 'covers' | 'certificates' | 'general';
  currentPath?: string | null;
  onUploadSuccess: (path: string) => void;
  accept?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  label,
  folder,
  currentPath,
  onUploadSuccess,
  accept = 'image/*,application/pdf',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedPath, setUploadedPath] = useState<string | null>(currentPath || null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);

    const { path, error: uploadError } = await adminService.uploadMedia(file, folder);

    setIsUploading(false);

    if (uploadError) {
      setError(uploadError.message);
    } else if (path) {
      setUploadedPath(path);
      onUploadSuccess(path);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-slate-300">{label}</label>

      <div
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
          error
            ? 'border-red-800/80 bg-red-950/20'
            : uploadedPath
            ? 'border-emerald-700/60 bg-emerald-950/10'
            : 'border-slate-700 hover:border-brand-500 bg-slate-900/50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
          disabled={isUploading}
        />

        {isUploading ? (
          <div className="flex flex-col items-center justify-center py-2 text-brand-400">
            <div className="w-6 h-6 border-2 border-slate-700 border-t-brand-500 rounded-full animate-spin mb-2" />
            <span className="text-xs font-medium">Enviando arquivo para o Supabase...</span>
          </div>
        ) : uploadedPath ? (
          <div className="flex items-center justify-center gap-2 text-emerald-400 py-1">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-xs font-medium truncate max-w-xs">{uploadedPath}</span>
            <span className="text-[10px] text-slate-400">(Clique para substituir)</span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-2 text-slate-400">
            <UploadCloud className="w-7 h-7 mb-1 text-slate-500" />
            <p className="text-xs font-medium text-slate-300">
              Clique ou arraste um arquivo (Máx 5MB)
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">JPG, PNG, WebP ou PDF</p>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-red-400 mt-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
