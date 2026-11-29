using HelpDesk.Application.DTOs.Dashboard;
using HelpDesk.Application.DTOs.Ticket;
using HelpDesk.Application.Interfaces.Dashboard;
using HelpDesk.Application.Interfaces.Tickets;

namespace HelpDesk.Application.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly ITicketRepository _ticketRepository;
        private readonly IUserRepository _userRepository;

        public DashboardService(
            ITicketRepository ticketRepository,
            IUserRepository userRepository)
        {
            _ticketRepository = ticketRepository;
            _userRepository = userRepository;
        }

        public async Task<DashboardStatsDto> GetDashboardStats()
        {
            var tickets = await _ticketRepository.GetAllTickets();
            var users = await _userRepository.GetAllAsync();

            return new DashboardStatsDto
            {
                TotalTickets = tickets.Count,
                OpenTickets = tickets.Count(t => t.Status == Domain.Enums.TicketStatus.Open),
                InProgressTickets = tickets.Count(t => t.Status == Domain.Enums.TicketStatus.InProgress),
                ResolvedTickets = tickets.Count(t => t.Status == Domain.Enums.TicketStatus.Resolved),
                ClosedTickets = tickets.Count(t => t.Status == Domain.Enums.TicketStatus.Closed),

                TotalCustomers = users.Count(u => u.Role == "Customer"),
                TotalAgents = users.Count(u => u.Role == "Agent")
            };
        }

        public async Task<UserDashboardStatsDto> GetUserDashboardStats(int userId, string role)
        {
            var tickets = role == "Customer"
                ? await _ticketRepository.GetTicketsByCustomerId(userId)
                : await _ticketRepository.GetTicketsByAgentId(userId);

            return new UserDashboardStatsDto
            {
                TotalTickets = tickets.Count,
                OpenTickets = tickets.Count(t => t.Status == Domain.Enums.TicketStatus.Open),
                InProgressTickets = tickets.Count(t => t.Status == Domain.Enums.TicketStatus.InProgress),
                ResolvedTickets = tickets.Count(t => t.Status == Domain.Enums.TicketStatus.Resolved),
                ClosedTickets = tickets.Count(t => t.Status == Domain.Enums.TicketStatus.Closed)
            };
        }

        public async Task<List<TicketResponseDto>> GetRecentTickets(int userId, string role)
        {
            var tickets = role switch
            {
                "Admin" => await _ticketRepository.GetRecentTicketsByAdmin(),
                "Customer" => await _ticketRepository.GetRecentTicketsByCustomerId(userId),
                "Agent" => await _ticketRepository.GetRecentTicketsByAgentId(userId),
                _ => throw new UnauthorizedAccessException("Invalid role.")
            };

            return tickets.Select(t => new TicketResponseDto
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                CustomerId = t.CustomerId,
                CustomerName = t.Customer.FullName,
                AssignedAgentId = t.AssignedAgentId,
                AssignedAgentName = t.AssignedAgent?.FullName,
                CategoryId = t.CategoryId,
                CategoryName = t.Category.Name,
                Status = t.Status,
                Priority = t.Priority,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                ResolvedAt = t.ResolvedAt
            }).ToList();
        }
    }
}