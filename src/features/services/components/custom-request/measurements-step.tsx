interface Measurements {
  lengthMm?: number;
  widthMm?: number;
  heightMm?: number;
  thicknessMm?: number;
  holeDiameterMm?: number;
  notes?: string;
}

interface MeasurementsStepProps {
  measurements: Measurements;
  onChange: (measurements: Measurements) => void;
}

const fields = [
  { key: "lengthMm", label: "الطول (mm)" },
  { key: "widthMm", label: "العرض (mm)" },
  { key: "heightMm", label: "الارتفاع (mm)" },
  { key: "thicknessMm", label: "السماكة (mm)" },
  { key: "holeDiameterMm", label: "قطر الثقب (mm)" },
] as const;

export function MeasurementsStep({
  measurements,
  onChange,
}: MeasurementsStepProps) {
  function updateField(key: keyof Measurements, value: string) {
    onChange({
      ...measurements,
      [key]: key === "notes" ? value : value === "" ? undefined : Number(value),
    });
  }

  return (
    <section dir="rtl" className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#14243c]">
          قياسات القطعة
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          أدخل القياسات المتوفرة لديك، واترك الحقول غير المعروفة فارغة.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map(({ key, label }) => (
          <div key={key}>
            <label className="mb-2 block text-sm font-medium">
              {label}
            </label>
            <input
              type="number"
              min={0}
              value={measurements[key] ?? ""}
              onChange={(e) => updateField(key, e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-[#3b1d55]"
            />
          </div>
        ))}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          ملاحظات إضافية
        </label>
        <textarea
          rows={3}
          value={measurements.notes ?? ""}
          onChange={(e) => updateField("notes", e.target.value)}
          placeholder="أي تفاصيل أخرى تساعدنا في تنفيذ القطعة..."
          className="w-full resize-none rounded-lg border border-gray-300 p-3 outline-none focus:border-[#3b1d55]"
        />
      </div>
    </section>
  );
}