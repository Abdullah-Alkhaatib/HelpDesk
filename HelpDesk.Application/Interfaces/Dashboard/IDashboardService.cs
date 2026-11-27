using HelpDesk.Application.DTOs.Dashboard;
using HelpDesk.Application.DTOs.Ticket;

namespace HelpDesk.Application.Interfaces.Dashboard
{
    public interface IDashboardService
    {
        Task<DashboardStatsDto> GetDashboardStats();

        Task<UserDashboardStatsDto> GetUserDashboardStats(int userId, string role);


        Task<List<TicketResponseDto>> GetRecentTickets(int userId, string role);
    }
}