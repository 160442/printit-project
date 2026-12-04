import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { env } from "@/shared/lib/env";

import {
  createCustomRequest,
  getMyCustomRequests,
  getCustomRequestById,
  resubmitCustomRequest,
} from "../api/custom-request.api";

import {
  mockCreateCustomRequest,
  mockGetMyCustomRequests,
  mockGetCustomRequestById,
  mockResubmitCustomRequest,
} from "../api/custom-request.mock";

import type {
  CreateCustomRequestInput,
  ResubmitCustomRequestInput,
} from "../types/custom-request.types";

export const customRequestKeys = {
  all: ["custom-requests"] as const,
  lists: () => [...customRequestKeys.all, "list"] as const,
  detail: (id: string) => [...customRequestKeys.all, "detail", id] as const,
};

const customRequestService = env.useMockApi
  ? {
      create: mockCreateCustomRequest,
      getAll: mockGetMyCustomRequests,
      getById: mockGetCustomRequestById,
      resubmit: mockResubmitCustomRequest,
    }
  : {
      create: createCustomRequest,
      getAll: getMyCustomRequests,
      getById: getCustomRequestById,
      resubmit: resubmitCustomRequest,
    };

export function useMyCustomRequests() {
  return useQuery({
    queryKey: customRequestKeys.lists(),
    queryFn: customRequestService.getAll,
  });
}

export function useCustomRequest(id: string) {
  return useQuery({
    queryKey: customRequestKeys.detail(id),
    queryFn: () => customRequestService.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateCustomRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCustomRequestInput) =>
      customRequestService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: customRequestKeys.lists(),
      });
      queryClient.invalidateQueries({ queryKey: ["requests"] });
    },
  });
}

export function useResubmitCustomRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ResubmitCustomRequestInput }) =>
      customRequestService.resubmit(id, data),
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