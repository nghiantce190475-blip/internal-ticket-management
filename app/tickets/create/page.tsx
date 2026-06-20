'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { createTicketSchema, CreateTicketFormData } from '../../../lib/validations';
import { useCreateTicket } from '../../../hooks/useCreateTicket';
import Link from 'next/link';

export default function CreateTicketPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<CreateTicketFormData>({
    resolver: zodResolver(createTicketSchema)
  });
  
  const createMutation = useCreateTicket();

  const onSubmit = (data: CreateTicketFormData) => {
    createMutation.mutate(data);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 min-h-screen bg-gray-50">
      <div className="mb-6 flex items-center space-x-4">
        <button onClick={() => router.back()} className="text-gray-500 hover:text-gray-900 transition-colors">
          &larr; Back
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Create New Ticket</h1>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input 
              {...register('title')}
              className="block w-full rounded-md border border-gray-300 px-4 py-2.5 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" 
              placeholder="Ex: Cannot login to the system..."
            />
            {errors.title && <p className="mt-1.5 text-sm text-red-600">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
            <textarea 
              {...register('description')}
              rows={6}
              className="block w-full rounded-md border border-gray-300 px-4 py-2.5 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" 
              placeholder="Describe the issue you are facing in detail..."
            />
            {errors.description && <p className="mt-1.5 text-sm text-red-600">{errors.description.message}</p>}
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100">
            <Link href="/tickets" className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50">
              Cancel
            </Link>
            <button 
              type="submit" 
              disabled={createMutation.isPending}
              className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            >
              {createMutation.isPending ? 'Creating...' : 'Create Ticket'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
