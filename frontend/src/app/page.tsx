'use client';

import { useCallback, useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { MobileFormModal } from '@/components/MobileFormModal';
import { RequestForm } from '@/components/RequestForm';
import { RequestList } from '@/components/RequestList';
import { API_BASE_URL } from '@/utils/constants';
import { QuoteRequestItem } from '@/types/request';

export default function HomePage() {
  const [requests, setRequests] = useState<QuoteRequestItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isMobileFormOpen, setIsMobileFormOpen] = useState<boolean>(false);

  const fetchRequests = useCallback(async (category: string) => {
    setLoading(true);
    setError(null);
    try {
      const query =
        category && category !== 'All'
          ? `?category=${encodeURIComponent(category)}`
          : '';
      const response = await fetch(`${API_BASE_URL}/api/requests${query}`);
      if (!response.ok) {
        throw new Error('Failed to load requests');
      }
      const payload = await response.json();
      setRequests(payload.data ?? []);
    } catch {
      setError('Could not load requests. Please ensure the backend API is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests(selectedCategory);
  }, [selectedCategory, fetchRequests]);

  function handleCreated(created: QuoteRequestItem) {
    if (selectedCategory === 'All' || selectedCategory === created.category) {
      setRequests((prev) => [created, ...prev]);
    } else {
      setSelectedCategory('All');
    }
    setIsMobileFormOpen(false);
  }

  return (
    <div className="min-h-screen bg-slate-50 lg:flex lg:h-screen lg:flex-col lg:overflow-hidden">
      <Header onOpenMobileForm={() => setIsMobileFormOpen(true)} />

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:min-h-0 lg:flex-1">
        <div className="grid grid-cols-1 gap-6 lg:h-full lg:grid-cols-12 lg:items-start">
          <div className="hidden lg:col-span-5 lg:block">
            <RequestForm apiBaseUrl={API_BASE_URL} onCreated={handleCreated} />
          </div>
          <div className="lg:col-span-7 lg:h-full lg:min-h-0">
            <RequestList
              requests={requests}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              loading={loading}
              error={error}
            />
          </div>
        </div>
      </main>

      <MobileFormModal
        isOpen={isMobileFormOpen}
        onClose={() => setIsMobileFormOpen(false)}
        apiBaseUrl={API_BASE_URL}
        onCreated={handleCreated}
      />
    </div>
  );
}
