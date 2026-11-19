using HelpDesk.Domain.Enums;

namespace HelpDesk.Application.DTOs.Ticket
{
    public class UpdateTicketStatusDto
    {
        public TicketStatus Status { get; set; }
    }
}