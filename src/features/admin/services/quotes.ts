import {
    collection,
    query,
    orderBy,
    onSnapshot,
    doc,
    updateDoc,
    serverTimestamp,
    type Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export type QuoteStatus = 'new' | 'contacted' | 'quoted' | 'closed';

export interface QuoteRequest {
    id: string;
    fullName: string;
    phone: string;
    email: string;
    service: string;
    message: string;
    locale: string;
    status: QuoteStatus;
    createdAt: Timestamp | null;
}

export function subscribeToQuotes(
    onData: (quotes: QuoteRequest[]) => void,
    onError: (error: Error) => void
) {
    const q = query(collection(db, 'quoteRequests'), orderBy('createdAt', 'desc'));

    return onSnapshot(
        q,
        (snapshot) => {
            onData(
                snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as QuoteRequest)
            );
        },
        onError
    );
}

export async function updateQuoteStatus(id: string, status: QuoteStatus) {
    await updateDoc(doc(db, 'quoteRequests', id), {
        status,
        updatedAt: serverTimestamp(),
    });
}