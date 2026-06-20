import React from 'react';
import Link from 'next/link';
import { Ticket } from '../types';

export function TicketCard({ ticket }: { ticket: Ticket }) {
  const statusColors = {
    'Open': 'bg-blue-100 text-blue-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    'Done': 'bg-green-100 text-green-800',
  };

  return (
    <Link href={`/tickets/${ticket.id}`} className="block">
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-gray-300 cursor-pointer">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{ticket.title}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{ticket.description}</p>
        <div className="flex justify-between items-center">
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusColors[ticket.status]}`}>
            {ticket.status}
          </span>
          <span className="text-xs text-gray-500">
            {new Date(ticket.createdAt).toLocaleDateString('en-US')}
          </span>
        </div>
      </div>
    </Link>
  );
}
