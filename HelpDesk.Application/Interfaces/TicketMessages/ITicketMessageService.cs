using HelpDesk.Application.DTOs.TicketMessage;

namespace HelpDesk.Application.Interfaces.TicketMessages
{
    public interface ITicketMessageService
    {
        Task<List<TicketMessageResponseDto>> GetMessagesByTicketId(int ticketId);

        Task<TicketMessageResponseDto> SendMessage(int ticketId, int senderId, SendTicketMessageDto messageDto);
    }
}
