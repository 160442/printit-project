
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  useCustomRequest,
  useResubmitCustomRequest,
} from "./use-custom-requests";

import {
  createResubmitCustomRequestSchema,
  type ResubmitCustomRequestFormValues,
} from "../schemas/custom-request.schema";

export function useResubmitCustomRequestForm(id: string) {
  const {
    data: request,
    isLoading,
    error,
  } = useCustomRequest(id);

  const resubmitMutation = useResubmitCustomRequest();

  const schema = useMemo(
    () =>
      request
        ? createResubmitCustomRequestSchema(request.attachments)
        : undefined,
    [request],
  );

  const form = useForm<ResubmitCustomRequestFormValues>({
    resolver: schema ? zodResolver(schema) : undefined,
    defaultValues: {
      status: "SUBMITTED",
      title: "",
      description: "",
      photos: [],
      removeAttachmentIds: [],
    },
  });

  useEffect(() => {
    if (!request) return;

    form.reset({
      status: "SUBMITTED",
      title: request.title,
      description: request.description,
      quantity: request.quantity,
      measurements: request.measurements ?? undefined,
      photos: [],
      removeAttachmentIds: [],
    });
  }, [request, form]);

  const canResubmit = request?.status === "NEEDS_INFO";

  const onSubmit = form.handleSubmit(async (values) => {
    if (!canResubmit) return;

    await resubmitMutation.mutateAsync({
      id,
      data: values,
    });
  });

  return {
    form,
    request,
    isLoading,
    loadError: error,
    canResubmit,
    onSubmit,
    isResubmitting: resubmitMutation.isPending,
    resubmitError: resubmitMutation.error,
  };
}
