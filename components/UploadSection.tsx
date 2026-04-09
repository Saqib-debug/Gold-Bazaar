"use client";

import FileUploadDropzone from "./ui/upload";

interface Props {
  uploadedFiles: File[];
  setUploadedFiles: (files: File[]) => void;
  uploadError: string;
  setUploadError: (val: string) => void;
}

export default function UploadSection({
  uploadedFiles,
  setUploadedFiles,
  uploadError,
  setUploadError,
}: Props) {
  return (
    <section className="max-w-[920px] mt-[50px] mx-auto p-6 rounded-2xl shadow-md border border-gray-300 bg-[hsl(38,34%,95%)]">
      <h2 className="text-2xl  mb-4">Upload Photo</h2>

      <FileUploadDropzone
        files={uploadedFiles}
        onChange={(files) => {
          setUploadedFiles(files);
          if (files.length > 0) setUploadError("");
        }}
        error={uploadError}
      />
    </section>
  );
}
