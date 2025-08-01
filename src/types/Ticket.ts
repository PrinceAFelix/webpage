export type TicketStatus = "Open" | "In Progress" | "Closed";

export interface Ticket {
  id: number;
  subject: string;
  status: TicketStatus;
  createdAt: string;
}
