interface DetailsStepProps {
  title: string;
  description: string;
  quantity: number;
  onChange: (field: string, value: string | number) => void;
}

export function DetailsStep({
  title,
  description,
  quantity,
  onChange,
}: DetailsStepProps) {
  return (
    <section dir="rtl" className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#14243c]">
          تفاصيل القطعة
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          أخبرنا ببعض التفاصيل عن القطعة التي تريد تصنيعها.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          اسم القطعة
        </label>
        <input
          value={title}
          onChange={(e) => onChange("title", e.target.value)}
          placeholder="مثلاً: غطاء جهاز"
          className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#3b1d55]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          وصف القطعة
        </label>
        <textarea
          value={description}
          onChange={(e) => onChange("description", e.target.value)}
          placeholder="اكتب وصفاً واضحاً للقطعة..."
          rows={4}
          className="w-full resize-none rounded-lg border border-gray-300 p-3 outline-none focus:border-[#3b1d55]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          الكمية المطلوبة
        </label>
        <input
          type="number"
          min={1}
          max={100}
          value={quantity}
          onChange={(e) =>
            onChange("quantity", Number(e.target.value))
          }
          className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#3b1d55]"
        />
      </div>
    </section>
  );
}