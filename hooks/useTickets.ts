import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

export function useTickets(searchTerm?: string) {
  return useQuery({
    queryKey: ['tickets', searchTerm || ''],
    queryFn: () => api.getTickets(searchTerm),
    staleTime: 30 * 1000,
  });
}
