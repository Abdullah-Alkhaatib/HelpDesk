using HelpDesk.Application.DTOs.Ticket;
using HelpDesk.Domain.Enums;

public interface ITicketService
{
    Task<List<TicketResponseDto>> GetAllTickets();

    Task<TicketResponseDto?> GetTicketById(int id);

    Task<List<TicketResponseDto>> GetTicketsByCustomerId(int customerId);

    Task<List<TicketResponseDto>> GetTicketsByAgentId(int agentId);

    Task CreateTicket(CreateTicketDto createTicketDto, int customerId);

    Task AssignAgent(int ticketId, int agentId);

    Task UpdateTicketStatus(int ticketId, TicketStatus status, int userId, bool isAdmin);

    Task UpdateTicketPriority(int ticketId, TicketPriority priority);

    Task<PagedTicketResponseDto> GetFilteredTickets( TicketFilterRequestDto filter, int? customerId = null, int? agentId = null );
}