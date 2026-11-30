
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { customRequestFlowSchema, type CustomRequestFlowFormValues } from "../schemas/custom-request-flow.schema";
import { mapCustomRequestFlowToInput } from "../utils/custom-request.mapper";

import { useCreateCustomRequest } from "./use-custom-requests";
import type { CustomRequestType } from "../types/custom-request.types";

export function useCustomRequestForm(type: CustomRequestType) {
  const createRequest = useCreateCustomRequest();

  const form = useForm<CustomRequestFlowFormValues>({
    resolver: zodResolver(customRequestFlowSchema),
    defaultValues: {
      type,
      title: "",
      description: "",
      quantity: 1,
      photos: [],

      deviceBrand: "",
      deviceModel: "",

      measurements: {},
      needsMeasurementHelp: false,

      usageContext: "",
      usageConditions: [],

      materialPreference: "NO_PREFERENCE",
      materialOther: "",
      colorPreference: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    const requestInput = mapCustomRequestFlowToInput(values);

    await createRequest.mutateAsync(requestInput);

    form.reset();
  });

  return {
    form,
    onSubmit,
    isCreating: createRequest.isPending,
    createError: createRequest.error,
  };
}
