// for customers and agents
namespace HelpDesk.Application.DTOs.Dashboard
{
    public class UserDashboardStatsDto
    {
        public int TotalTickets { get; set; }

        public int OpenTickets { get; set; }

        public int InProgressTickets { get; set; }

        public int ResolvedTickets { get; set; }

        public int ClosedTickets { get; set; }
    }
}