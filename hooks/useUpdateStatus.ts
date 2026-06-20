import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { TicketStatus } from '../types';

export function useUpdateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: TicketStatus }) => 
      api.updateTicketStatus(id, status),
    onSuccess: (data, variables) => {

      queryClient.invalidateQueries({ queryKey: ['ticket', variables.id] });

      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });
}
