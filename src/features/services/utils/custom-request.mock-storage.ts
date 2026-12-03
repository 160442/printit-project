
import type { CustomRequest } from "../types/custom-request.types";

const STORAGE_KEY = "print-it:mock-custom-requests";

export function getMockCustomRequests(): CustomRequest[] {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    return storedData ? JSON.parse(storedData) as CustomRequest[] : [];
  } catch {
    return [];
  }
}

export function saveMockCustomRequests(
  requests: CustomRequest[],
): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}
