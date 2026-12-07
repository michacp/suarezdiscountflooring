// src/features/quote/components/QuoteForm.tsx
'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { cn } from '@/shared/utils/cn';
import { saveQuoteRequest } from '../services/saveQuoteRequest';
import { validateQuoteForm } from '../utils/validateQuoteForm';
import type { QuoteFormValues, QuoteFormErrors, SubmitStatus } from '../types';

interface QuoteFormProps {
  variant?: 'compact' | 'wide';
  className?: string;
  onSuccess?: () => void; // útil para cerrar el modal, por ejemplo
}

const INITIAL_VALUES: QuoteFormValues = {
  fullName: '',
  phone: '',
  email: '',
  service: 'hardwood',
  message: '',
  company: '', // honeypot
};

export default function QuoteForm({ variant = 'wide', className, onSuccess }: QuoteFormProps) {
  const t = useTranslations('quoteForm');
  const locale = useLocale();
  const isWide = variant === 'wide';

  const [values, setValues] = useState<QuoteFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof QuoteFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Honeypot: si un bot llenó este campo oculto, fingimos éxito y no hacemos nada
    if (values.company.trim() !== '') {
      setStatus('success');
      return;
    }

    const validationErrors = validateQuoteForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    try {
      await saveQuoteRequest(values, locale);
      setStatus('success');
      setValues(INITIAL_VALUES);
      onSuccess?.();
    } catch (error) {
      console.error('Error saving quote request:', error);
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className={cn('rounded-xl bg-green-50 p-6 text-center ring-1 ring-green-200', className)}>
        <p className="font-semibold text-green-800">{t('successTitle')}</p>
        <p className="mt-1 text-sm text-green-700">{t('successMessage')}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-4 text-sm font-medium text-brand-navy underline underline-offset-2"
        >
          {t('sendAnother')}
        </button>
      </div>
    );
  }

  return (
    <form
      className={cn('grid grid-cols-1 gap-5 text-left', isWide && 'md:grid-cols-2', className)}
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Honeypot - oculto visualmente y para lectores de pantalla */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          type="text"
          id="company"
          name="company"
          value={values.company}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase mb-1.5 text-slate-700">
          {t('fullName')}
        </label>
        <input
          type="text"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          placeholder={t('fullNamePlaceholder')}
          className={cn(
            'w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-brand-navy focus:outline-none text-sm transition-shadow',
            errors.fullName ? 'border-red-400' : 'border-slate-300'
          )}
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-red-600">{t('errors.fullName')}</p>
        )}
      </div>

      <div>
        <label className="block text-xs font-bold uppercase mb-1.5 text-slate-700">
          {t('phone')}
        </label>
        <input
          type="tel"
          name="phone"
          value={values.phone}
          onChange={handleChange}
          placeholder={t('phonePlaceholder')}
          className={cn(
            'w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-brand-navy focus:outline-none text-sm transition-shadow',
            errors.phone ? 'border-red-400' : 'border-slate-300'
          )}
        />
        {errors.phone && <p className="mt-1 text-xs text-red-600">{t('errors.phone')}</p>}
      </div>

      <div>
        <label className="block text-xs font-bold uppercase mb-1.5 text-slate-700">
          {t('email')}
        </label>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          placeholder={t('emailPlaceholder')}
          className={cn(
            'w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-brand-navy focus:outline-none text-sm transition-shadow',
            errors.email ? 'border-red-400' : 'border-slate-300'
          )}
        />
        {errors.email && <p className="mt-1 text-xs text-red-600">{t('errors.email')}</p>}
      </div>

      <div>
        <label className="block text-xs font-bold uppercase mb-1.5 text-slate-700">
          {t('service')}
        </label>
        <select
          name="service"
          value={values.service}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-navy focus:outline-none text-sm text-slate-700 transition-shadow"
        >
          <option value="hardwood">{t('serviceOptions.hardwood')}</option>
          <option value="lvp">{t('serviceOptions.lvp')}</option>
          <option value="carpet">{t('serviceOptions.carpet')}</option>
          <option value="repair">{t('serviceOptions.repair')}</option>
        </select>
      </div>

      <div className={cn(isWide && 'md:col-span-2')}>
        <label className="block text-xs font-bold uppercase mb-1.5 text-slate-700">
          {t('message')}
        </label>
        <textarea
          name="message"
          rows={isWide ? 3 : 4}
          value={values.message}
          onChange={handleChange}
          placeholder={t('messagePlaceholder')}
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-navy focus:outline-none text-sm resize-none transition-shadow"
        />
      </div>

      {status === 'error' && (
        <div className={cn(isWide && 'md:col-span-2')}>
          <p className="text-sm text-red-600">{t('errorMessage')}</p>
        </div>
      )}

      <div className={cn(isWide && 'md:col-span-2')}>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full bg-brand-red hover:bg-brand-red-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform active:scale-95 text-base"
        >
          {status === 'submitting' ? t('submitting') : t('submit')}
        </button>
      </div>
    </form>
  );
}