using HelpDesk.Domain.Entities;

namespace HelpDesk.Application.Interfaces.TicketMessages
{
    public interface ITicketMessageRepository
    {
        Task<List<TicketMessage>> GetMessagesByTicketId(int ticketId);
        Task AddMessage(TicketMessage message);
        Task SaveChanges();
    }
}
