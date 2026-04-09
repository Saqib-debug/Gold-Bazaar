"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { ImageUp, X, Check } from "lucide-react";

interface Props {
  files: File[];
  onChange: (files: File[]) => void;
  error?: string;
}

export default function FileUploadDropzone({ files, onChange, error }: Props) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onChange([...files, ...acceptedFiles]);
    },
    [files, onChange],
  );

  const removeFile = (index: number) => {
    onChange(files.filter((_, i) => i !== index));
  };

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [],
      "image/jpg": [],
      "image/png": [],
      "image/gif": [],
    },
    noClick: true,
  });

  const tips = [
    {
      bold: "Adding at least 3 pictures",
      rest: " improves the chances for a quick sale.",
    },
    {
      bold: "Adding clear Front and Back pictures",
      rest: " increases the quality of your Ad and gets you noticed more.",
    },
    {
      bold: "Photos should be",
      rest: " in 'jpeg, jpg, png, gif' format only.",
      center: true,
    },
  ];

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded p-6 transition
          ${isDragActive ? "border-yellow-500 bg-yellow-50" : error ? "border-red-400" : "border-gray-300"}`}
      >
        <input {...getInputProps()} />

        {/* Upload trigger row */}
        <div className="flex items-center justify-center gap-6 py-6">
          <div className="w-16 h-16 rounded-full bg-[hsl(36,18%,79%)] flex items-center justify-center shrink-0">
            <ImageUp size={28} className="text-gray-700" />
          </div>
          <div className="flex flex-col items-start gap-1">
            <button
              type="button"
              onClick={open}
              className="bg-[#BE890E] hover:bg-[#A6700B] text-white font-bold text-sm px-6 py-3 rounded-md transition-colors"
            >
              +ADD PHOTO
            </button>
            <p className="text-xs text-gray-500">(Max limit 1 MB per image)</p>
          </div>
        </div>

        {/* Preview grid — shown when files exist, replaces tips */}
        {files.length > 0 ? (
          <div className="mt-2 flex flex-wrap justify-center gap-6 pb-4">
            {files.map((file, index) => (
              <div key={index} className="relative">
                {/* Red X button outside top-right */}
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="absolute -top-3 -right-3 z-10 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center shadow transition-colors"
                >
                  <X size={14} />
                </button>
                {/* Image with gold border */}
                <div className="border-2 border-[#BE890E] rounded-xl overflow-hidden">
                  <img
                    src={URL.createObjectURL(file)}
                    alt="preview"
                    className="w-36 h-28 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Tips — only shown when no files */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tips.slice(0, 2).map((tip, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Check size={16} className="text-[#BE890E] mt-0.5 shrink-0" />
                  <p className="text-xs text-gray-700">
                    <span className="font-bold">{tip.bold}</span>
                    {tip.rest}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-start justify-center gap-2 mt-3">
              <Check size={16} className="text-[#BE890E] mt-0.5 shrink-0" />
              <p className="text-sm text-gray-700">
                <span className="font-bold">{tips[2].bold}</span>
                {tips[2].rest}
              </p>
            </div>
          </>
        )}
      </div>

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
