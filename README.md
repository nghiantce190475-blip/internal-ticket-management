ITMS - Internal Ticket Management System

This is a modern front-end application built for internal ticket management, developed within a strict 5-working-day timeline.  

Tech Stack
Framework: Next.js 14+ (App Router) Language: TypeScript 5+ (Strict mode) State Management: TanStack Query v5 Styling: Tailwind CSS v3 and shadcn/ui concepts Forms and Validation: React Hook Form v7 + Zod v3 API Client: Axios v1+   

Architecture and Folder Structure
The project completely isolates the User Interface (UI) from data fetching logic:
app/: Contains UI routes and the security middleware.
components/: Contains reusable UI components like SkeletonList and ErrorCard.
hooks/: Contains custom hooks isolating TanStack Query logic.
lib/: Configures Axios instance, Zod schemas, and the Mock API.
types/: Defines global TypeScript interfaces.  

Installation and Running
1. Clone the repository
Command: git clone https://github.com/nghiantce190475-blip/internal-ticket-management
Command: cd internal-ticket-system
2. Install dependencies
Command: npm install
3. Launch the project
Command: npm run dev
Open http://localhost:3000 in your browser.

Simulated Authentication
Credentials: Enter any valid email format and any password with 6 or more characters.
Mechanism: Successful validation drops a mock token cookie (auth-token) expiring in 8 hours, managed by middleware.ts.
Note: User/admin roles are intentionally unforced to keep the login criteria standardized.  

Mock API and Testing States
The application leverages Option A (In-Memory Module Array) with a 400ms - 800ms delay to simulate real network cycles. To test different states in lib/mock-api.ts:  
1. Loading States: Increase the timeout inside the delay function to hold the skeleton loaders longer.  
2. Error States: Force an error (e.g., throw new Error) inside getTickets to audit the ErrorCard Retry mechanism. Navigate to a non-existent ID to check 404 flows.  
3. Cache Invalidation: Mutations execute automatic invalidations using queryClient.invalidateQueries upon creating a ticket, updating status, or adding comments.  

Known Limitations
1. Role-Based Access Control (RBAC): Currently, all tokens share equal read/write access. A future enhancement involves splitting roles for Users and Technicians.
2. Optimistic Updates: Status updates can be enhanced by performing immediate UI changes before the API promise resolves.