import React, { useRef } from 'react';
import { FiUpload, FiX } from 'react-icons/fi';

/**
 * ImageUploadBox — drag-or-click zone for a single image.
 * Handles preview and remove in-component.
 */
export default function ImageUploadBox({
  value,
  onChange,
  onRemove,
  uploading = false,
  label = 'Upload Image',
  hint = 'JPG, PNG • Max 5MB',
  aspectClass = 'aspect-video',
}) {
  const inputRef = useRef();

  return (
    <div className={`relative rounded-2xl overflow-hidden border-2 border-dashed border-stone-200 ${aspectClass} bg-stone-50`}>
      {value ? (
        <>
          <img src={value} alt="preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onRemove}
            className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-lg transition-colors"
          >
            <FiX size={14} />
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full h-full flex flex-col items-center justify-center gap-2 upload-zone cursor-pointer"
        >
          {uploading ? (
            <>
              <span className="w-7 h-7 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-stone-400 text-xs">Uploading…</span>
            </>
          ) : (
            <>
              <FiUpload className="text-stone-400 text-xl" />
              <span className="text-stone-500 text-sm font-medium">{label}</span>
              <span className="text-stone-400 text-xs">{hint}</span>
            </>
          )}
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => onChange(e.target.files[0])}
      />
    </div>
  );
}
