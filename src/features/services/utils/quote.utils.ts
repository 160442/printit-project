import type { Quote } from "../types/quote.types";

export function isQuoteValid(quote: Quote): boolean {
  return (
    quote.status === "SENT" &&
    Number.isFinite(Date.parse(quote.expiresAt)) &&
    Date.now() < Date.parse(quote.expiresAt)
  );
}

export function canDecideQuote(quote: Quote): boolean {
  return isQuoteValid(quote);
}