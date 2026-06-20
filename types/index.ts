export type TicketStatus = 'Open' | 'In Progress' | 'Done';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  createdAt: Date;
}

export interface Comment {
  id: string;
  ticketId: string;
  content: string;
  createdAt: Date;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}
