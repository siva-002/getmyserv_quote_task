import { QuoteRequestItem } from '@/types/request';

interface RequestCardProps {
  request: QuoteRequestItem;
}

function formatAed(amount: number): string {
  return `AED ${amount.toLocaleString('en-AE')}`;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('en-AE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function RequestCard({ request }: RequestCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
          {request.category}
        </span>
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
          {request.quotesCount} {request.quotesCount === 1 ? 'Quote' : 'Quotes'}
        </span>
      </div>

      <h3 className="mt-2.5 text-base font-semibold text-slate-900">{request.title}</h3>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
        <span className="font-semibold text-slate-900">{formatAed(request.budgetAed)}</span>
        <span>•</span>
        <span>{request.city}</span>
        <span>•</span>
        <span>Posted {formatDate(request.createdAt)}</span>
      </div>
    </article>
  );
}

