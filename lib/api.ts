import axios from 'axios';
import { getTickets, getTicketById, createTicket, updateTicketStatus, addComment, CreateTicketData } from './mock-api';
import { TicketStatus } from '../types';

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  return config;
});

export const api = {
  getTickets: async (search?: string) => {
    return getTickets(search);
  },

  getTicketById: async (id: string) => {
    return getTicketById(id);
  },

  createTicket: async (data: CreateTicketData) => {
    return createTicket(data);
  },

  updateTicketStatus: async (id: string, status: TicketStatus) => {
    return updateTicketStatus(id, status);
  },

  addComment: async (ticketId: string, content: string) => {
    return addComment(ticketId, content);
  }
};
