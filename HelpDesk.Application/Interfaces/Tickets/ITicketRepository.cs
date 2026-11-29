using HelpDesk.Application.DTOs.Ticket;
using HelpDesk.Domain.Entities;

namespace HelpDesk.Application.Interfaces.Tickets
{
    public interface ITicketRepository
    {
        Task<List<Ticket>> GetAllTickets();

        Task<Ticket?> GetTicketById(int id);

        Task<List<Ticket>> GetTicketsByCustomerId(int customerId);

        Task<List<Ticket>> GetTicketsByAgentId(int agentId);

        Task AddTicket(Ticket ticket);

        Task UpdateTicket(Ticket ticket);

        Task SaveChanges();

        Task<(List<Ticket> Tickets, int totalFilteredRecords)> GetFilteredTickets( TicketFilterRequestDto filter, int? customerId = null, int? agentId = null);

        Task<List<Ticket>> GetRecentTicketsByCustomerId(int customerId);

        Task<List<Ticket>> GetRecentTicketsByAgentId(int agentId);

        Task<List<Ticket>> GetRecentTicketsByAdmin();
    }
}