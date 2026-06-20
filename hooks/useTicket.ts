import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

export function useTicket(id?: string) {
  return useQuery({
    queryKey: ['ticket', id],
    queryFn: () => api.getTicketById(id!),
    enabled: !!id,
  });
}
