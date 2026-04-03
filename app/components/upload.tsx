"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, X } from "lucide-react";

export default function FileUploadDropzone() {
  const [files, setFiles] = useState<File[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
  });

  return (
    <div className="w-full">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 cursor-pointer transition
        ${
          isDragActive
            ? "border-yellow-500 bg-yellow-50"
            : "border-gray-300 hover:border-yellow-400"
        }`}
      >
        <input {...getInputProps()} />

        <UploadCloud className="w-10 h-10 text-gray-400 mb-3" />

        <p className="text-sm text-gray-600 font-medium">
          Drag & drop images here
        </p>
        <p className="text-xs text-gray-400 mt-1">
          or click to browse (PNG, JPG)
        </p>
      </div>

      {/* Preview */}
      {files.length > 0 && (
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {files.map((file, index) => (
            <div
              key={index}
              className="relative border rounded-lg overflow-hidden"
            >
              <img
                src={URL.createObjectURL(file)}
                alt="preview"
                className="w-full h-32 object-cover"
              />

              <button
                type="button"
                onClick={() => removeFile(index)}
                className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-black"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
