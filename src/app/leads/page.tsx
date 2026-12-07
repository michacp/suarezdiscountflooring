'use client';

import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/features/admin/context/AuthContext';
import {
  subscribeToQuotes,
  updateQuoteStatus,
  type QuoteRequest,
  type QuoteStatus,
} from '@/features/admin/services/quotes';

const STATUS_LABELS: Record<QuoteStatus, string> = {
  new: 'Nueva',
  contacted: 'Contactado',
  quoted: 'Cotizado',
  closed: 'Cerrado',
};

const STATUS_STYLES: Record<QuoteStatus, string> = {
  new: 'bg-brand-red/10 text-brand-red ring-brand-red/20',
  contacted: 'bg-amber-50 text-amber-700 ring-amber-200',
  quoted: 'bg-blue-50 text-blue-700 ring-blue-200',
  closed: 'bg-slate-100 text-slate-600 ring-slate-200',
};

const SERVICE_LABELS: Record<string, string> = {
  hardwood: 'Madera',
  lvp: 'LVP / Vinilo',
  carpet: 'Alfombra',
  repair: 'Reparación',
};

export default function LeadsPage() {
  const { user, signOut } = useAuth();
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<QuoteStatus | 'all'>('all');

  useEffect(() => {
    const unsubscribe = subscribeToQuotes(
      (data) => {
        setQuotes(data);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const filtered = useMemo(
    () => (filter === 'all' ? quotes : quotes.filter((q) => q.status === filter)),
    [quotes, filter]
  );

  const newCount = quotes.filter((q) => q.status === 'new').length;

  return (
    <main className="min-h-screen bg-surface-bg">
      <header className="border-b border-black/5 bg-brand-navy">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-bold text-white">Cotizaciones</h1>
            <p className="text-xs text-white/60">{user?.email}</p>
          </div>
          <button
            onClick={signOut}
            className="rounded-btn bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <FilterChip active={filter === 'all'} onClick={() => setFilter('all')}>
            Todas ({quotes.length})
          </FilterChip>
          {(Object.keys(STATUS_LABELS) as QuoteStatus[]).map((s) => (
            <FilterChip key={s} active={filter === s} onClick={() => setFilter(s)}>
              {STATUS_LABELS[s]}
              {s === 'new' && newCount > 0 ? ` (${newCount})` : ''}
            </FilterChip>
          ))}
        </div>

        {loading ? (
          <p className="mt-10 text-center text-sm text-slate-500">Cargando...</p>
        ) : filtered.length === 0 ? (
          <p className="mt-10 text-center text-sm text-slate-500">
            No hay cotizaciones en esta categoría.
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            {filtered.map((quote) => (
              <QuoteCard key={quote.id} quote={quote} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-btn px-4 py-1.5 text-sm font-medium transition ${
        active
          ? 'bg-brand-navy text-white'
          : 'bg-surface-card text-slate-600 ring-1 ring-black/5 hover:bg-slate-50'
      }`}
    >
      {children}
    </button>
  );
}

function QuoteCard({ quote }: { quote: QuoteRequest }) {
  const [updating, setUpdating] = useState(false);

  async function handleStatusChange(status: QuoteStatus) {
    setUpdating(true);
    try {
      await updateQuoteStatus(quote.id, status);
    } catch (err) {
      console.error(err);
      alert('No se pudo actualizar el estado.');
    } finally {
      setUpdating(false);
    }
  }

  const date = quote.createdAt?.toDate().toLocaleString('es-ES', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <article className="rounded-2xl bg-surface-card p-5 shadow-sm ring-1 ring-black/5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-brand-navy">{quote.fullName}</h2>
          <p className="mt-0.5 text-xs text-slate-500">{date ?? 'Sin fecha'}</p>
        </div>
        <span
          className={`rounded-btn px-3 py-1 text-xs font-semibold ring-1 ${
            STATUS_STYLES[quote.status]
          }`}
        >
          {STATUS_LABELS[quote.status]}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-xs font-bold uppercase text-slate-400">Teléfono</dt>
          <dd>
            <a href={`tel:${quote.phone}`} className="text-brand-navy hover:underline">
              {quote.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase text-slate-400">Email</dt>
          <dd className="truncate">
            <a href={`mailto:${quote.email}`} className="text-brand-navy hover:underline">
              {quote.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase text-slate-400">Servicio</dt>
          <dd className="text-slate-700">
            {SERVICE_LABELS[quote.service] ?? quote.service}
          </dd>
        </div>
      </dl>

      {quote.message && (
        <p className="mt-4 rounded-lg bg-surface-bg p-3 text-sm leading-relaxed text-slate-600">
          {quote.message}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-black/5 pt-4">
        <span className="text-xs font-bold uppercase text-slate-400">Marcar como:</span>
        {(Object.keys(STATUS_LABELS) as QuoteStatus[])
          .filter((s) => s !== quote.status)
          .map((s) => (
            <button
              key={s}
              onClick={() => handleStatusChange(s)}
              disabled={updating}
              className="rounded-btn bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-200 disabled:opacity-50"
            >
              {STATUS_LABELS[s]}
            </button>
          ))}
      </div>
    </article>
  );
}