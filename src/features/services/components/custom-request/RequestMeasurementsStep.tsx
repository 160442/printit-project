import { Button } from "@/shared/components/ui/button";
import { buttonVariants } from "@/shared/components/ui/buttonVariants";
import { cn } from "@/shared/lib/utils";
import { useState } from "react";
import {
  validateMeasurementsDraft,
} from "../../utils/request-measurements.utils";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import {
  convertMeasurementsDraftUnit,
  type MeasurementFieldKey,
  type MeasurementUnit,
  type RequestMeasurementsDraft,
  type RequestMeasurementsErrors,
} from "../../utils/request-measurements.utils";

interface RequestMeasurementsStepProps {
  draft: RequestMeasurementsDraft;
  errors: RequestMeasurementsErrors;
  onChange: (draft: RequestMeasurementsDraft) => void;
  /** Back to Stage 1 (Photos). */
  onBack: () => void;
  /** Called only after the measurements validate. */
  onNext: () => void;
}

const UNIT_LABEL: Record<MeasurementUnit, string> = {
  mm: "مليمتر (مم)",
  cm: "سنتيمتر (سم)",
};

const DIMENSION_FIELDS: { key: MeasurementFieldKey; label: string }[] = [
  { key: "length", label: "الطول" },
  { key: "width", label: "العرض" },
  { key: "height", label: "الارتفاع / العمق" },
];

const GUIDANCE_STEPS = [
  "ضع القطعة بجانب مسطرة وصوّرها من الأعلى.",
  "قس أبعد نقطتين للطول والعرض.",
  "أضف صورة جانبية توضّح العمق ونقاط التثبيت.",
];

function MeasurementField({
  fieldKey,
  label,
  draft,
  error,
  onValueChange,
}: {
  fieldKey: MeasurementFieldKey;
  label: string;
  draft: RequestMeasurementsDraft;
  error?: string;
  onValueChange: (key: MeasurementFieldKey, value: string) => void;
}) {
  const id = `measurement-${fieldKey}`;

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        dir="ltr"
        className="text-right"
        placeholder={draft.unit === "cm" ? "سم" : "مم"}
        value={draft[fieldKey]}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onValueChange(fieldKey, event.target.value)}
      />
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Stage 3 of the request flow. Fully controlled: the draft lives in the
 * request flow so it survives Previous / Next. Photos are owned by the
 * images stage; this step only points the user back to it.
 */
export function RequestMeasurementsStep({
  draft,
  onChange,
  onBack,
  onNext,
}: Omit<RequestMeasurementsStepProps, "errors">) {
  const [showErrors, setShowErrors] = useState(false);
  const errors: RequestMeasurementsErrors = showErrors
    ? validateMeasurementsDraft(draft)
    : {};

  function handleNext() {
    if (Object.keys(validateMeasurementsDraft(draft)).length > 0) {
      setShowErrors(true);
      return;
    }
    onNext();
  }

  const nextUnit: MeasurementUnit = draft.unit === "mm" ? "cm" : "mm";

  function handleValueChange(key: MeasurementFieldKey, value: string) {
    onChange({ ...draft, [key]: value });
  }

  return (
    <section dir="rtl" className="space-y-6">
      <div className="space-y-6">
        <h2 className="text-xl font-bold">القياسات الأساسية</h2>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold">
            الوحدة المعتمدة: {UNIT_LABEL[draft.unit]}
          </p>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() =>
              onChange(convertMeasurementsDraftUnit(draft, nextUnit))
            }
          >
            {nextUnit === "cm" ? "تغيير إلى سنتيمتر" : "تغيير إلى مليمتر"}
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {DIMENSION_FIELDS.map(({ key, label }) => (
            <MeasurementField
              key={key}
              fieldKey={key}
              label={label}
              draft={draft}
              error={errors[key]}
              onValueChange={handleValueChange}
            />
          ))}
        </div>

        <MeasurementField
          fieldKey="mountingDistance"
          label="المسافة بين نقاط التثبيت · اختياري"
          draft={draft}
          error={errors.mountingDistance}
          onValueChange={handleValueChange}
        />

        <div className="rounded-xl bg-muted p-5">
          <h3 className="mb-3 text-base font-bold">كيف أقيس القطعة؟</h3>
          <ol className="list-inside list-decimal space-y-1 text-sm text-muted-foreground">
            {GUIDANCE_STEPS.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ol>
        </div>

        <div className="space-y-1.5 rounded-xl bg-primary/15 p-5">
          <h3 className="text-base font-bold">لا تعرف المقاس؟ لا توقف طلبك.</h3>
          <p className="text-sm text-muted-foreground">
            يمكنك متابعة الطلب مع طلب مساعدة القياس. سنطلب المعلومات الناقصة
            قبل إعداد العرض النهائي.
          </p>
        </div>

        <label
          htmlFor="needs-measurement-help"
          className="flex cursor-pointer items-center gap-2 text-sm font-semibold"
        >
          <input
            id="needs-measurement-help"
            type="checkbox"
            checked={draft.needsMeasurementHelp}
            onChange={(event) =>
              onChange({
                ...draft,
                needsMeasurementHelp: event.target.checked,
              })
            }
            className="size-4 rounded border-input accent-brand"
          />
          أحتاج مساعدة الفريق لتأكيد القياسات
        </label>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            السابق
          </button>
          <button
            type="button"
            onClick={handleNext}
            className={cn(buttonVariants({ size: "lg" }))}
          >
            التالي: الاستخدام والخامة
          </button>
        </div>
      </div>
    </section>
  );
}
