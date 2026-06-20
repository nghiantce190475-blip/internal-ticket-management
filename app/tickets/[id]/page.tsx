'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { commentSchema, CommentFormData } from '../../../lib/validations';
import { useTicket } from '../../../hooks/useTicket';
import { useUpdateStatus } from '../../../hooks/useUpdateStatus';
import { useAddComment } from '../../../hooks/useAddComment';
import { ErrorCard } from '../../../components/ErrorCard';
import { SkeletonList } from '../../../components/SkeletonList';
import { TicketStatus } from '../../../types';

export default function TicketDetailPage() {
  const params = useParams();
  const router = useRouter();
  const ticketId = params.id as string;

  const { data, isLoading, isError, refetch, error } = useTicket(ticketId);
  const updateStatusMutation = useUpdateStatus();
  const addCommentMutation = useAddComment();



  const { register, handleSubmit, reset, formState: { errors } } = useForm<CommentFormData>({
    resolver: zodResolver(commentSchema)
  });

  if (isLoading) return <div className="max-w-4xl mx-auto p-6 min-h-screen bg-gray-50"><SkeletonList count={1} /></div>;

  if (isError) {
    if ((error as any)?.statusCode === 404) {
      return (
        <div className="max-w-4xl mx-auto p-6 text-center mt-20 min-h-screen">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ticket not found</h2>
          <p className="text-gray-500 mb-6">This ticket may have been deleted or does not exist.</p>
          <button onClick={() => router.push('/tickets')} className="text-blue-600 hover:underline font-medium">
            &larr; Back to list
          </button>
        </div>
      );
    }
    return <div className="max-w-4xl mx-auto p-6 min-h-screen bg-gray-50"><ErrorCard onRetry={() => refetch()} /></div>;
  }

  if (!data) return null;

  const { ticket, comments } = data;

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateStatusMutation.mutate({ id: ticket.id, status: e.target.value as TicketStatus });
  };

  const onSubmitComment = (formData: CommentFormData) => {
    addCommentMutation.mutate({ ticketId: ticket.id, content: formData.content }, {
      onSuccess: () => reset()
    });
  };

  const statusColors = {
    'Open': 'bg-blue-100 text-blue-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    'Done': 'bg-green-100 text-green-800',
  };

  return (
    <div className="max-w-4xl mx-auto p-6 min-h-screen bg-gray-50">
      <div className="mb-6 flex items-center space-x-4">
        <button onClick={() => router.push('/tickets')} className="text-gray-500 hover:text-gray-900 transition-colors">
          &larr; Back to list
        </button>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold text-gray-900">{ticket.title}</h1>
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-500">Status:</span>
            <div className="flex flex-col items-end">
              <select
                value={ticket.status}
                onChange={handleStatusChange}
                disabled={updateStatusMutation.isPending}
                className={`rounded-md border-0 py-1.5 pl-3 pr-8 text-sm font-semibold shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 disabled:opacity-50 disabled:cursor-not-allowed ${statusColors[ticket.status]}`}
              >
                <option value="Open" className="bg-white text-gray-900">Open</option>
                <option value="In Progress" className="bg-white text-gray-900">In Progress</option>
                <option value="Done" className="bg-white text-gray-900">Done</option>
              </select>
            </div>
          </div>
        </div>

        <div className="prose max-w-none text-gray-700 mb-8 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg border border-gray-100">
          {ticket.description}
        </div>

        <div className="text-sm text-gray-500 border-t border-gray-100 pt-4">
          Created at: {new Date(ticket.createdAt).toLocaleString('en-US')}
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Discussion ({comments.length})</h2>

        <div className="space-y-4 mb-8">
          {comments.map(comment => (
            <div key={comment.id} className="rounded-lg bg-white p-5 border border-gray-200 shadow-sm">
              <p className="text-gray-800 mb-3">{comment.content}</p>
              <div className="text-xs font-medium text-gray-500">
                {new Date(comment.createdAt).toLocaleString('en-US')}
              </div>
            </div>
          ))}
          {comments.length === 0 && (
            <p className="text-gray-500 italic text-center py-4">No comments yet.</p>
          )}
        </div>

        <div className="rounded-lg bg-white p-5 border border-gray-200 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Add a new comment</h3>
          <form onSubmit={handleSubmit(onSubmitComment)}>
            <textarea
              {...register('content')}
              rows={3}
              className="block w-full rounded-md border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter your comment..."
            />
            {errors.content && <p className="mt-1.5 text-sm text-red-600">{errors.content.message}</p>}
            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                disabled={addCommentMutation.isPending}
                className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
              >
                {addCommentMutation.isPending ? 'Sending...' : 'Post Comment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
