import type { PaginatedResponse } from "../types/pagination.types";
import { apiClient } from "@/api/client";
import type {
  CustomRequest,
  CreateCustomRequestInput,
  ResubmitCustomRequestInput,
} from "../types/custom-request.types";
import {
  createCustomRequestFormData,
  resubmitCustomRequestFormData,
} from "./custom-request.form-data";

const BASE_URL = "/custom-requests";

export async function createCustomRequest(
  data: CreateCustomRequestInput,
): Promise<CustomRequest> {
  const formData = createCustomRequestFormData(data);

  const response = await apiClient.post<CustomRequest>(
    BASE_URL,
    formData,
    { timeout: 60_000 },
  );

  return response.data;
}

export async function getMyCustomRequests(): Promise<
  PaginatedResponse<CustomRequest>
> {
  const response = await apiClient.get<
    PaginatedResponse<CustomRequest>
  >(BASE_URL);

  return response.data;
}

export async function getCustomRequestById(
  id: string,
): Promise<CustomRequest> {
  const response = await apiClient.get<CustomRequest>(
    `${BASE_URL}/${id}`,
  );

  return response.data;
}

export async function resubmitCustomRequest(
  id: string,
  data: ResubmitCustomRequestInput,
): Promise<CustomRequest> {
  const formData = resubmitCustomRequestFormData(data);

  const response = await apiClient.patch<CustomRequest>(
    `${BASE_URL}/${id}`,
    formData,
    { timeout: 60_000 },
  );

  return response.data;
}
