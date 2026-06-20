'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTickets } from '../../hooks/useTickets';
import { TicketCard } from '../../components/TicketCard';
import { SkeletonList } from '../../components/SkeletonList';
import { ErrorCard } from '../../components/ErrorCard';

export default function TicketsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const router = useRouter();

  const { data: tickets, isLoading, isError, refetch } = useTickets(debouncedSearch);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  return (
    <div className="max-w-5xl mx-auto p-6 min-h-screen bg-gray-50">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Ticket List</h1>
        <div className="flex space-x-3">
          <Link href="/tickets/create" className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700">
            Create Ticket
          </Link>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 pl-4 pr-10 py-2.5 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        {isLoading && <SkeletonList count={4} />}

        {isError && <ErrorCard onRetry={() => refetch()} />}

        {!isLoading && !isError && tickets && (
          tickets.length === 0 ? (
            <div className="text-center rounded-xl border border-dashed border-gray-300 py-16 bg-white">
              <p className="text-gray-500">No matching tickets found.</p>
            </div>
          ) : (
            tickets.map(ticket => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))
          )
        )}
      </div>
    </div>
  );
}
