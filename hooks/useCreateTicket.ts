import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { api } from '../lib/api';
import { CreateTicketData } from '../lib/mock-api';

export function useCreateTicket() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (data: CreateTicketData) => api.createTicket(data),
    onSuccess: () => {

      queryClient.invalidateQueries({ queryKey: ['tickets'] });

      router.push('/tickets');
    },
  });
}
