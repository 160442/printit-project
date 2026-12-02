interface Measurements {
  lengthMm?: number;
  widthMm?: number;
  heightMm?: number;
  thicknessMm?: number;
  holeDiameterMm?: number;
  notes?: string;
}

interface ReviewStepProps {
  title: string;
  description: string;
  quantity: number;
  photos: File[];
  measurements: Measurements;
}

export function ReviewStep({
  title,
  description,
  quantity,
  photos,
  measurements,
}: ReviewStepProps) {
  const measurementLabels: Record<string, string> = {
    lengthMm: "الطول",
    widthMm: "العرض",
    heightMm: "الارتفاع",
    thicknessMm: "السماكة",
    holeDiameterMm: "قطر الثقب",
  };

  return (
    <section dir="rtl" className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-[#14243c]">
          مراجعة الطلب
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          تحقق من المعلومات قبل إرسال طلبك.
        </p>
      </div>

      <div className="space-y-3 rounded-xl border border-gray-200 p-4">
        <div>
          <p className="text-sm text-gray-500">اسم القطعة</p>
          <p className="font-semibold">{title || "—"}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">الوصف</p>
          <p>{description || "—"}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">الكمية</p>
          <p>{quantity}</p>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 p-4">
        <h3 className="mb-3 font-semibold">القياسات</h3>

        {Object.entries(measurementLabels).map(([key, label]) => {
          const value = measurements[key as keyof Measurements];

          return (
            <div key={key} className="flex justify-between py-1 text-sm">
              <span className="text-gray-500">{label}</span>
              <span>{value ? `${value} mm` : "غير محدد"}</span>
            </div>
          );
        })}

        {measurements.notes && (
          <p className="mt-3 border-t pt-3 text-sm">
            {measurements.notes}
          </p>
        )}
      </div>

      <div className="rounded-xl border border-gray-200 p-4">
        <h3 className="mb-2 font-semibold">الصور</h3>
        <p className="text-sm text-gray-600">
          تم إرفاق {photos.length} صورة.
        </p>
      </div>
    </section>
  );
}