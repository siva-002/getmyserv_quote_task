'use client';

import { RequestForm } from '@/components/RequestForm';
import { QuoteRequestItem } from '@/types/request';

interface MobileFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiBaseUrl: string;
  onCreated: (created: QuoteRequestItem) => void;
}

export function MobileFormModal({
  isOpen,
  onClose,
  apiBaseUrl,
  onCreated,
}: MobileFormModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Post a Service Request"
    >
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-10 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          ✕
        </button>
        <RequestForm apiBaseUrl={apiBaseUrl} onCreated={onCreated} />
      </div>
    </div>
  );
}

