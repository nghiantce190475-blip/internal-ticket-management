import { Ticket, Comment, TicketStatus, ApiError } from '../types';

const defaultTickets: Ticket[] = [
  {
    id: 't-1',
    title: 'Cannot access staging server',
    description: 'I get a 403 Forbidden error when trying to access staging.company.internal.',
    status: 'Open',
    createdAt: new Date('2026-06-10T08:00:00Z'),
  },
  {
    id: 't-2',
    title: 'Update onboarding documentation',
    description: 'The frontend onboarding doc needs to be updated with the new React 18 standards.',
    status: 'In Progress',
    createdAt: new Date('2026-06-10T09:30:00Z'),
  },
  {
    id: 't-3',
    title: 'Fix typo in dashboard header',
    description: 'It says "Dashboard" instead of "Dashbaord" now.',
    status: 'Done',
    createdAt: new Date('2026-06-09T14:15:00Z'),
  },
  {
    id: 't-4',
    title: 'Add dark mode support',
    description: 'Users are requesting a dark mode for the internal tool to reduce eye strain.',
    status: 'Open',
    createdAt: new Date('2026-06-11T10:00:00Z'),
  },
  {
    id: 't-5',
    title: 'Investigate slow API response on user list',
    description: 'The /api/users endpoint takes over 2 seconds to resolve. Needs performance profiling.',
    status: 'In Progress',
    createdAt: new Date('2026-06-11T11:45:00Z'),
  }
];

const defaultComments: Comment[] = [
  {
    id: 'c-1',
    ticketId: 't-1',
    content: 'I am also experiencing this issue from the guest network.',
    createdAt: new Date('2026-06-10T08:30:00Z'),
  },
  {
    id: 'c-2',
    ticketId: 't-1',
    content: 'DevOps team has been notified. They are looking into the VPN config.',
    createdAt: new Date('2026-06-10T09:15:00Z'),
  }
];

let tickets: Ticket[] = [];
let comments: Comment[] = [];

const isBrowser = typeof window !== 'undefined';

if (isBrowser) {
  const dataVersion = localStorage.getItem('data-version');
  if (dataVersion !== '1.3') {
    localStorage.removeItem('tickets');
    localStorage.removeItem('comments');
    localStorage.setItem('data-version', '1.3');
  }

  const storedTickets = localStorage.getItem('tickets');
  const storedComments = localStorage.getItem('comments');

  if (storedTickets) tickets = JSON.parse(storedTickets);
  else {
    tickets = defaultTickets;
    localStorage.setItem('tickets', JSON.stringify(tickets));
  }

  if (storedComments) comments = JSON.parse(storedComments);
  else {
    comments = defaultComments;
    localStorage.setItem('comments', JSON.stringify(comments));
  }
}

const saveData = () => {
  if (isBrowser) {
    localStorage.setItem('tickets', JSON.stringify(tickets));
    localStorage.setItem('comments', JSON.stringify(comments));
  }
};

const delay = () => {
  const ms = Math.floor(Math.random() * 401) + 400;
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const getTickets = async (search?: string): Promise<Ticket[]> => {
  await delay();
  if (search) {
    const lowerSearch = search.toLowerCase();
    return tickets.filter(
      t => t.title.toLowerCase().includes(lowerSearch) ||
        t.description.toLowerCase().includes(lowerSearch)
    );
  }
  return [...tickets];
};

export const getTicketById = async (id: string): Promise<{ ticket: Ticket; comments: Comment[] }> => {
  await delay();
  const ticket = tickets.find(t => t.id === id);
  if (!ticket) {
    const error: ApiError = { message: 'Ticket not found', statusCode: 404 };
    throw error;
  }

  const ticketComments = comments.filter(c => c.ticketId === id);
  return { ticket, comments: ticketComments };
};

export type CreateTicketData = Omit<Ticket, 'id' | 'createdAt' | 'status'>;

export const createTicket = async (data: CreateTicketData): Promise<Ticket> => {
  await delay();

  if (data.title.length > 100) {
    const error: ApiError = { message: 'Title cannot exceed 100 characters', statusCode: 400 };
    throw error;
  }

  const newTicket: Ticket = {
    id: `t-${Date.now()}`,
    title: data.title,
    description: data.description,
    status: 'Open',
    createdAt: new Date(),
  };

  tickets = [newTicket, ...tickets];
  saveData();
  return newTicket;
};

export const updateTicketStatus = async (id: string, status: TicketStatus): Promise<Ticket> => {
  await delay();

  const ticketIndex = tickets.findIndex(t => t.id === id);
  if (ticketIndex === -1) {
    const error: ApiError = { message: 'Ticket not found', statusCode: 404 };
    throw error;
  }

  const updatedTicket = { ...tickets[ticketIndex], status };
  tickets = [
    ...tickets.slice(0, ticketIndex),
    updatedTicket,
    ...tickets.slice(ticketIndex + 1)
  ];

  saveData();
  return updatedTicket;
};

export const addComment = async (ticketId: string, content: string): Promise<Comment> => {
  await delay();

  const ticketExists = tickets.some(t => t.id === ticketId);
  if (!ticketExists) {
    const error: ApiError = { message: 'Ticket not found', statusCode: 404 };
    throw error;
  }

  const newComment: Comment = {
    id: `c-${Date.now()}`,
    ticketId,
    content,
    createdAt: new Date(),
  };

  comments = [...comments, newComment];
  saveData();
  return newComment;
};
