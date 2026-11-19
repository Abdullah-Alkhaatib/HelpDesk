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
    }
}