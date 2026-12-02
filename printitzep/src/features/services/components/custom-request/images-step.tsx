import { useEffect, useMemo } from "react";

interface ImagesStepProps {
  photos: File[];
  onChange: (photos: File[]) => void;
}

export function ImagesStep({ photos, onChange }: ImagesStepProps) {
  const previews = useMemo(
    () => photos.map((photo) => URL.createObjectURL(photo)),
    [photos],
  );

  useEffect(() => {
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  function handleFiles(files: FileList | null) {
    if (!files) return;

    const selected = Array.from(files);
    const validFiles = selected.filter((file) =>
      ["image/jpeg", "image/png", "image/webp"].includes(file.type),
    );

    onChange([...photos, ...validFiles].slice(0, 5));
  }

  function removePhoto(index: number) {
    onChange(photos.filter((_, i) => i !== index));
  }

  return (
    <section dir="rtl" className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#14243c]">
          أضف صور القطعة
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          ارفع صورًا واضحة تساعدنا على فهم طلبك.
          يمكنك إضافة حتى 5 صور.
        </p>
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 p-8 text-center transition hover:border-[#3b1d55]">
        <span className="text-3xl text-[#3b1d55]">＋</span>
        <span className="mt-2 font-semibold text-[#14243c]">
          اختر الصور
        </span>
        <span className="mt-1 text-xs text-gray-500">
          PNG, JPG, WEBP
        </span>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          disabled={photos.length >= 5}
          onChange={(event) => {
            handleFiles(event.target.files);
            event.target.value = "";
          }}
          className="hidden"
        />
      </label>

      {previews.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {previews.map((preview, index) => (
            <div key={`${photos[index].name}-${index}`} className="relative">
              <img
                src={preview}
                alt={`صورة القطعة ${index + 1}`}
                className="h-32 w-full rounded-lg border object-cover"
              />

              <button
                type="button"
                onClick={() => removePhoto(index)}
                aria-label="حذف الصورة"
                className="absolute left-2 top-2 rounded-full bg-white px-2 py-1 text-sm text-red-600 shadow"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500">
        {photos.length} / 5 صور
      </p>
    </section>
  );
}