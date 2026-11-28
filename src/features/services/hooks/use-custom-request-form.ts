import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  createCustomRequestSchema,
  type CreateCustomRequestFormValues,
} from "../schemas/custom-request.schema";

import { useCreateCustomRequest } from "./use-custom-requests";
import type { CustomRequestType } from "../types/custom-request.types";

export function useCustomRequestForm(type: CustomRequestType) {
  const createRequest = useCreateCustomRequest();

  const form = useForm<CreateCustomRequestFormValues>({
    resolver: zodResolver(createCustomRequestSchema),
    defaultValues: {
      type,
      title: "",
      description: "",
      quantity: 1,
      measurements: {},
      photos: [],
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    await createRequest.mutateAsync(values);
    form.reset();
  });

  return {
    form,
    onSubmit,
    isCreating: createRequest.isPending,
    createError: createRequest.error,
  };
}
