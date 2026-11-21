using HelpDesk.Domain.Enums;

namespace HelpDesk.Application.DTOs.Ticket
{
    public class TicketFilterRequestDto
    {
        public int CurrentPage { get; set; } = 1;
        public int PageSize { get; set; } = 10;

        public string? Search { get; set; }

        public TicketStatus? Status { get; set; }
        public TicketPriority? Priority { get; set; }

        public int? CategoryId { get; set; }
    }
}