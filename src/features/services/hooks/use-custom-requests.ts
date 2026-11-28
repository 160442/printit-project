
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createCustomRequest,
  getMyCustomRequests,
  getCustomRequestById,
  resubmitCustomRequest,
} from "../api/custom-request.api";

import type {
  CreateCustomRequestInput,
  ResubmitCustomRequestInput,
} from "../types/custom-request.types";

export const customRequestKeys = {
  all: ["custom-requests"] as const,
  lists: () => [...customRequestKeys.all, "list"] as const,
  detail: (id: string) => [...customRequestKeys.all, "detail", id] as const,
};

export function useMyCustomRequests() {
  return useQuery({
    queryKey: customRequestKeys.lists(),
    queryFn: getMyCustomRequests,
  });
}

export function useCustomRequest(id: string) {
  return useQuery({
    queryKey: customRequestKeys.detail(id),
    queryFn: () => getCustomRequestById(id),
    enabled: Boolean(id),
  });
}

export function useCreateCustomRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCustomRequestInput) =>
      createCustomRequest(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: customRequestKeys.lists(),
      });
    },
  });
}

export function useResubmitCustomRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: ResubmitCustomRequestInput;
    }) => resubmitCustomRequest(id, data),

    onSuccess: (updatedRequest) => {
      queryClient.invalidateQueries({
        queryKey: customRequestKeys.lists(),
      });

      queryClient.setQueryData(
        customRequestKeys.detail(updatedRequest.id),
        updatedRequest,
      );
    },
  });
}
