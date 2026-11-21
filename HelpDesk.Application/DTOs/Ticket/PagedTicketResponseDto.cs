namespace HelpDesk.Application.DTOs.Ticket
{
    public class PagedTicketResponseDto
    {
        public List<TicketResponseDto> Tickets { get; set; } = new();

        public int CurrentPage { get; set; }
        public int PageSize { get; set; } // عدد التذاكر في كل صفحة
        public int totalFilteredRecords { get; set; }
        public int TotalPages { get; set; }
    }
}