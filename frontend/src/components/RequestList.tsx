'use client';

import { CategoryFilter } from '@/components/CategoryFilter';
import { RequestCard } from '@/components/RequestCard';
import { QuoteRequestItem } from '@/types/request';

interface RequestListProps {
  requests: QuoteRequestItem[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  loading: boolean;
  error: string | null;
}

export function RequestList({
  requests,
  selectedCategory,
  onSelectCategory,
  loading,
  error,
}: RequestListProps) {
  return (
    <section className="space-y-4 lg:flex lg:h-full lg:min-h-0 lg:flex-col">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Open Quote Requests</h2>
          <p className="text-sm text-slate-600">
            {loading ? 'Loading requests...' : `${requests.length} request(s) found`}
          </p>
        </div>
      </div>

      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {!loading && !error && requests.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-700">No requests found</p>
          <p className="mt-1 text-xs text-slate-500">
            {selectedCategory === 'All'
              ? 'Be the first to post a service request using the form.'
              : `No requests in "${selectedCategory}" yet. Try another category or post one!`}
          </p>
        </div>
      )}

      <div className="space-y-3 pr-1 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
        {requests.map((req) => (
          <RequestCard key={req.id} request={req} />
        ))}
      </div>
    </section>
  );
}
