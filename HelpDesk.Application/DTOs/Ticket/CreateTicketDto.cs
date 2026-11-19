using HelpDesk.Domain.Enums;

namespace HelpDesk.Application.DTOs.Ticket
{
    public class CreateTicketDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public int CategoryId { get; set; }
        public TicketPriority Priority { get; set; } = TicketPriority.Medium;
    }
}