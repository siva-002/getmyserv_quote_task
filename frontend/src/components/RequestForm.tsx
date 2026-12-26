'use client';

import { useState, SubmitEvent } from 'react';
import { CATEGORIES, UAE_CITIES, QuoteRequestItem } from '@/types/request';
import { FieldErrors, validateRequestForm } from '@/utils/validateRequest';

interface RequestFormProps {
  apiBaseUrl: string;
  onCreated: (created: QuoteRequestItem) => void;
}

export function RequestForm({ apiBaseUrl, onCreated }: RequestFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [budgetAed, setBudgetAed] = useState('');
  const [city, setCity] = useState<string>(UAE_CITIES[0]);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    setSuccessMessage(null);

    const clientErrors = validateRequestForm({ title, category, budgetAed, city });
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch(`${apiBaseUrl}/api/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          category,
          budgetAed: Number(budgetAed),
          city,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setFormError(payload.error || 'Could not submit your request. Please check your input.');
        return;
      }

      onCreated(payload.data);
      setTitle('');
      setBudgetAed('');
      setSuccessMessage('Your quote request has been posted!');
    } catch {
      setFormError('Unable to reach the server. Please make sure the API is running.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-semibold text-slate-900">Post a Service Request</h2>
      <p className="mt-1 text-sm text-slate-600">
        Describe what you need and your budget in AED to receive quotes.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        {formError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            {formError}
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-700"
          >
            {successMessage}
          </div>
        )}

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-700">
            Request Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (fieldErrors.title) setFieldErrors((prev) => ({ ...prev, title: undefined }));
            }}
            placeholder="e.g. Split AC deep cleaning for 2BR apartment"
            className={`mt-1.5 block w-full rounded-lg border px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 ${
              fieldErrors.title
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'
            }`}
          />
          {fieldErrors.title && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.title}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-slate-700">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                if (fieldErrors.category)
                  setFieldErrors((prev) => ({ ...prev, category: undefined }));
              }}
              className={`mt-1.5 block w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 ${
                fieldErrors.category
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'
              }`}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {fieldErrors.category && (
              <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.category}</p>
            )}
          </div>

          <div>
            <label htmlFor="city" className="block text-sm font-medium text-slate-700">
              City
            </label>
            <select
              id="city"
              name="city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                if (fieldErrors.city) setFieldErrors((prev) => ({ ...prev, city: undefined }));
              }}
              className={`mt-1.5 block w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 ${
                fieldErrors.city
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'
              }`}
            >
              {UAE_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {fieldErrors.city && (
              <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.city}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="budgetAed" className="block text-sm font-medium text-slate-700">
            Budget (AED)
          </label>
          <div className="relative mt-1.5">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-xs font-semibold text-slate-500">
              AED
            </span>
            <input
              id="budgetAed"
              name="budgetAed"
              type="number"
              min={50}
              step={1}
              value={budgetAed}
              onChange={(e) => {
                setBudgetAed(e.target.value);
                if (fieldErrors.budgetAed)
                  setFieldErrors((prev) => ({ ...prev, budgetAed: undefined }));
              }}
              placeholder="500"
              className={`block w-full rounded-lg border py-2.5 pl-12 pr-3 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 ${
                fieldErrors.budgetAed
                  ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100'
              }`}
            />
          </div>
          {fieldErrors.budgetAed && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.budgetAed}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Posting Request...' : 'Submit Request'}
        </button>
      </form>
    </section>
  );
}

