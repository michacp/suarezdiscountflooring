export type ServiceOption = "hardwood" | "lvp" | "carpet" | "repair";

export interface QuoteFormValues {
    fullName: string;
    phone: string;
    email: string;
    service: ServiceOption;
    message: string;
    // honeypot: campo invisible para humanos, si viene lleno es un bot
    company: string;
}

export interface QuoteFormErrors {
    fullName?: string;
    phone?: string;
    email?: string;
}

export type SubmitStatus = "idle" | "submitting" | "success" | "error";