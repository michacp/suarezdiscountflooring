import type { QuoteFormValues, QuoteFormErrors } from "../types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Acepta formatos como (555) 000-0000, 555-000-0000, 5550000000, +1 555 000 0000
const PHONE_REGEX = /^[\d\s()+-]{7,20}$/;

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
    const errors: QuoteFormErrors = {};

    if (values.fullName.trim().length < 2) {
        errors.fullName = "required";
    }

    if (!PHONE_REGEX.test(values.phone.trim())) {
        errors.phone = "invalid";
    }

    if (!EMAIL_REGEX.test(values.email.trim())) {
        errors.email = "invalid";
    }

    return errors;
}