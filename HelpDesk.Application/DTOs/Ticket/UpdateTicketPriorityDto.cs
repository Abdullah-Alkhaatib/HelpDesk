using HelpDesk.Domain.Enums;

namespace HelpDesk.Application.DTOs.Ticket
{
    public class UpdateTicketPriorityDto
    {
        public TicketPriority Priority { get; set; }
    }
}