import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { QuoteFormValues } from "../types";

export async function saveQuoteRequest(
    values: Omit<QuoteFormValues, "company">,
    locale: string
) {
    await addDoc(collection(db, "quoteRequests"), {
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        service: values.service,
        message: values.message.trim(),
        locale,
        status: "new",
        createdAt: serverTimestamp(),
    });
}