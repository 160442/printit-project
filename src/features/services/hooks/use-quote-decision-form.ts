import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  shippingAddressSchema,
  type ShippingAddressFormValues,
} from "../schemas/shipping-address.schema";

import { useDecideQuote } from "./use-quotes";

import type { Quote, QuoteDecisionInput } from "../types/quote.types";
import { canDecideQuote } from "../utils/quote.utils";

export function useQuoteDecisionForm(quote: Quote) {
  const decideQuote = useDecideQuote();
  const canDecide = canDecideQuote(quote);

  const form = useForm<ShippingAddressFormValues>({
    resolver: zodResolver(shippingAddressSchema),
    defaultValues: {
      recipientName: "",
      phone: "",
      city: "",
      details: "",
    },
  });

  const onAccept = form.handleSubmit(async (shippingAddress) => {
    if (!canDecide) return;
    const data: QuoteDecisionInput = {
      status: "ACCEPTED",
      shippingAddress,
    };

    await decideQuote.mutateAsync({
      id: quote.id,
      data,
    });

    form.reset();
  });

  const onDecline = async () => {
    if (!canDecide) return;
    await decideQuote.mutateAsync({
      id: quote.id,
      data: {
        status: "DECLINED",
      },
    });
  };

  return {
    form,
    onAccept,
    onDecline,
    canDecide,
    isSubmitting: decideQuote.isPending,
    decisionError: decideQuote.error,
  };
}
