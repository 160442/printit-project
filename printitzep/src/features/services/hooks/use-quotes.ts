import { orderKeys } from "./use-orders";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { decideQuote, getQuoteById } from "../api/quote.api";

import type { QuoteDecisionInput } from "../types/quote.types";
import { customRequestKeys } from "./use-custom-requests";

export const quoteKeys = {
  all: ["quotes"] as const,
  detail: (id: string) => [...quoteKeys.all, "detail", id] as const,
};

export function useQuote(id: string) {
  return useQuery({
    queryKey: quoteKeys.detail(id),
    queryFn: () => getQuoteById(id),
    enabled: Boolean(id),
  });
}

export function useDecideQuote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: QuoteDecisionInput;
    }) => decideQuote(id, data),

    onSuccess: (result) => {
  queryClient.setQueryData(
    quoteKeys.detail(result.quote.id),
    result.quote,
  );

  queryClient.invalidateQueries({
    queryKey: customRequestKeys.lists(),
  });

  if (result.order) {
    queryClient.setQueryData(
      orderKeys.detail(result.order.id),
      result.order,
    );

    queryClient.invalidateQueries({
      queryKey: orderKeys.lists(),
    });
  }
},
  });
}
