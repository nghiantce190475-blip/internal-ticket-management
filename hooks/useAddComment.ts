import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';

export function useAddComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ ticketId, content }: { ticketId: string; content: string }) => 
      api.addComment(ticketId, content),
    onSuccess: (data, variables) => {

      queryClient.invalidateQueries({ queryKey: ['ticket', variables.ticketId] });
    },
  });
}
