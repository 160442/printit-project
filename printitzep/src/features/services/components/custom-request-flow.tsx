import {useState } from "react";
import { useCustomRequestForm } from "../hooks/use-custom-request-form";
import type { CustomRequestType } from "../types/custom-request.types";
import type { Measurements } from "../types/custom-request.types";

import { ImagesStep } from "./custom-request/images-step";
import { DetailsStep } from "./custom-request/details-step";
import { MeasurementsStep } from "./custom-request/measurements-step";
import { ReviewStep } from "./custom-request/review-step";

const steps = ["الصور", "التفاصيل", "القياسات", "المراجعة"];

export function CustomRequestFlow({
  type = "FROM_IMAGE",
}: {
  type?: CustomRequestType;
}) {
  const [step, setStep] = useState(0);
  const [photos, setPhotos] = useState<File[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [measurements, setMeasurements] = useState<Measurements>({});

  const { form, onSubmit, isCreating, createError } =
    useCustomRequestForm(type);



  async function handleNext() {
    const fields = [
      ["photos"],
      ["title", "description", "quantity"],
      [],
    ][step] as ("photos" | "title" | "description" | "quantity")[];

    fields.forEach((field) => {
      if (field === "photos") form.setValue(field, photos);
      if (field === "title") form.setValue(field, title);
      if (field === "description") form.setValue(field, description);
      if (field === "quantity") form.setValue(field, quantity);
    });

    const isValid = await form.trigger(fields);

    if (isValid) {
      setStep((current) => current + 1);
    }
  }

  async function handleSubmit() {
    form.setValue("type", type);
    form.setValue("photos", photos);
    form.setValue("title", title);
    form.setValue("description", description);
    form.setValue("quantity", quantity);
    form.setValue("measurements", measurements);

    const isValid = await form.trigger();

    if (!isValid) return;

    try {
      await onSubmit();

      setStep(0);
      setPhotos([]);
      setTitle("");
      setDescription("");
      setQuantity(1);
      setMeasurements({});
    } catch {
      // Keep entered data so the user can retry.
    }
  }

  const errors = form.formState.errors;

  return (
    <div dir="rtl" className="mx-auto w-full max-w-3xl space-y-8">
      <div>
        <div className="mb-3 flex justify-between text-sm text-gray-500">
          <span>
            الخطوة {step + 1} من {steps.length}
          </span>
          <span>{steps[step]}</span>
        </div>

        <div className="flex gap-2">
          {steps.map((label, index) => (
            <div
              key={label}
              className={`h-2 flex-1 rounded-full ${
                index <= step ? "bg-[#3b1d55]" : "bg-gray-200"
              }`}
            />
          ))}
        </div>
      </div>

      {step === 0 && (
        <>
          <ImagesStep photos={photos} onChange={setPhotos} />
          {errors.photos && (
            <p className="text-sm text-red-600">
              يرجى إضافة صورة واحدة على الأقل.
            </p>
          )}
        </>
      )}

      {step === 1 && (
        <>
          <DetailsStep
            title={title}
            description={description}
            quantity={quantity}
            onChange={(field, value) => {
              if (field === "title") setTitle(String(value));
              if (field === "description") setDescription(String(value));
              if (field === "quantity") setQuantity(Number(value));
            }}
          />

          {errors.title && (
            <p className="text-sm text-red-600">
              اسم القطعة يجب أن يكون بين 3 و180 حرفًا.
            </p>
          )}

          {errors.description && (
            <p className="text-sm text-red-600">
              الوصف يجب أن يكون بين 15 و5000 حرف.
            </p>
          )}

          {errors.quantity && (
            <p className="text-sm text-red-600">
              الكمية يجب أن تكون بين 1 و100.
            </p>
          )}
        </>
      )}

      {step === 2 && (
        <MeasurementsStep
          measurements={measurements}
          onChange={setMeasurements}
        />
      )}

      {step === 3 && (
        <ReviewStep
          title={title}
          description={description}
          quantity={quantity}
          photos={photos}
          measurements={measurements}
        />
      )}

      {createError && (
        <p role="alert" className="text-sm text-red-600">
          تعذر إرسال الطلب. حاول مرة أخرى.
        </p>
      )}

      <div className="flex justify-between border-t pt-5">
        <button
          type="button"
          disabled={step === 0 || isCreating}
          onClick={() => setStep((current) => current - 1)}
          className="rounded-lg border px-5 py-2 disabled:opacity-40"
        >
          السابق
        </button>

        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={handleNext}
            disabled={isCreating}
            className="rounded-lg bg-[#ffcc05] px-6 py-2 font-semibold text-[#14243c] disabled:opacity-40"
          >
            التالي
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isCreating}
            className="rounded-lg bg-[#ffcc05] px-6 py-2 font-semibold text-[#14243c] disabled:opacity-50"
          >
            {isCreating ? "جارٍ الإرسال..." : "إرسال الطلب"}
          </button>
        )}
      </div>
    </div>
  );
}