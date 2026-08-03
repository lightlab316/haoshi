import React, { useRef, useState } from 'react';
import { Image as ImageIcon, Upload, CheckCircle2, Link as LinkIcon } from 'lucide-react';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  required?: boolean;
}

export default function ImageUploadField({ label, value, onChange, required = false }: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const [urlInput, setUrlInput] = useState(value || '');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const result = uploadEvent.target?.result as string;
      if (result) {
        onChange(result);
        setUrlInput(result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-gray-700">
          {label} {required && <span className="text-[#FD7192]">*</span>}
        </label>
        <div className="flex items-center gap-1 text-[11px]">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-2 py-0.5 rounded font-bold transition-all ${mode === 'upload' ? 'bg-[#FD7192] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            直接上傳檔案
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-2 py-0.5 rounded font-bold transition-all ${mode === 'url' ? 'bg-[#FD7192] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            輸入圖片網址
          </button>
        </div>
      </div>

      {mode === 'upload' ? (
        <div className="space-y-2">
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 hover:border-[#FD7192] bg-[#FAFDFD] hover:bg-rose-50/20 rounded-2xl p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 group"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            {value ? (
              <div className="relative w-full h-32 rounded-xl overflow-hidden border border-gray-200">
                <img src={value} alt="Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-extrabold gap-1.5">
                  <Upload size={16} /> 點擊更換圖片檔案
                </div>
              </div>
            ) : (
              <>
                <div className="w-10 h-10 rounded-full bg-[#64EEEF]/30 text-[#222222] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Upload size={20} className="text-[#FD7192]" />
                </div>
                <div>
                  <span className="text-xs font-black text-[#222222]">點擊此處上傳電腦中的圖片</span>
                  <p className="text-[10px] text-gray-400 mt-0.5">支援 PNG, JPG, WEBP 格式，系統即時轉存</p>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div>
          <input
            type="text"
            placeholder="https://images.unsplash.com/..."
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setUrlInput(e.target.value);
            }}
            className="w-full px-3.5 py-2.5 bg-[#FAFDFD] border border-[#E7E7E7] rounded-xl text-xs font-medium"
          />
        </div>
      )}
    </div>
  );
}
