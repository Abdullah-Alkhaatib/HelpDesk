export interface TicketMessage {
    id: number;
    ticketId: number;
    senderId: number;
    senderName: string;
    message: string;
    createdAt: string;
}

export interface SendTicketMessage {
    message: string;
}