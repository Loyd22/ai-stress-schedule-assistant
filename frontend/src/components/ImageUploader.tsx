type ImageUploaderProps = {
  selectedFile: File | null;
  onFileSelect: (file: File) => void;
};


function ImageUploader({ selectedFile, onFileSelect }: ImageUploaderProps) {
  return (
    <div className="min-w-0 rounded-3xl border border-dashed border-teal-400/30 bg-white/[0.04] p-4 shadow-[0_0_80px_rgba(45,212,191,0.08)] backdrop-blur-xl sm:p-6">
      <label className="block cursor-pointer rounded-2xl border border-white/10 bg-slate-950/60 p-5 text-center transition hover:border-teal-300/50 hover:bg-teal-400/5 sm:p-8">
        <input
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          onChange={(event) => {
            const file = event.target.files?.[0];

            if (file) {
              onFileSelect(file);
            }
          }}
          className="sr-only"
        />

        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-teal-400/30 bg-teal-400/10 text-2xl text-teal-200">
          ↑
        </span>

        <span className="mt-5 block text-base font-bold text-white sm:text-lg">
          Drop your schedule image here
        </span>

        <span className="mt-2 block text-sm text-slate-400">
          PNG, JPG, or JPEG supported
        </span>

        <span className="mt-5 inline-flex rounded-full bg-gradient-to-r from-teal-300 to-cyan-400 px-5 py-2 text-sm font-bold text-slate-950 shadow-[0_0_35px_rgba(45,212,191,0.25)]">
          Choose Image
        </span>
      </label>

      {selectedFile && (
        <p className="mt-4 inline-flex max-w-full rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-teal-100">
          <span className="truncate">Selected: {selectedFile.name}</span>
        </p>
      )}
    </div>
  );
}

export default ImageUploader;
