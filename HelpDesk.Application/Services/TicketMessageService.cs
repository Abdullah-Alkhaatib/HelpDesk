using HelpDesk.Application.DTOs.TicketMessage;
using HelpDesk.Application.Interfaces.TicketMessages;
using HelpDesk.Domain.Entities;

namespace HelpDesk.Application.Services
{
    public class TicketMessageService : ITicketMessageService
    {
        private readonly ITicketMessageRepository _ticketMessageRepository;
        private readonly IUserRepository _userRepository;

        public TicketMessageService(ITicketMessageRepository ticketMessageRepository, IUserRepository userRepository)
        {
            _ticketMessageRepository = ticketMessageRepository;
            _userRepository = userRepository;
        }

        public async Task<List<TicketMessageResponseDto>> GetMessagesByTicketId(int ticketId)
        {
            var messages = await _ticketMessageRepository.GetMessagesByTicketId(ticketId);

            return messages.Select(m => new TicketMessageResponseDto
            {
                Id = m.Id,
                TicketId = m.TicketId,
                SenderId = m.SenderId,
                SenderName = m.Sender.FullName, 
                Message = m.Message,
                CreatedAt = m.CreatedAt
            }).ToList();
        }

        public async Task<TicketMessageResponseDto> SendMessage(int ticketId, int senderId, SendTicketMessageDto messageDto)
        {
            var messages = new TicketMessage
            {
                TicketId = ticketId,
                SenderId = senderId,
                Message = messageDto.Message,
                CreatedAt = DateTime.UtcNow
            };

            await _ticketMessageRepository.AddMessage(messages);
            await _ticketMessageRepository.SaveChanges();

            var sender = await _userRepository.GetByIdAsync(senderId);

            return new TicketMessageResponseDto
            {
                Id = messages.Id,
                TicketId = messages.TicketId,
                SenderId = messages.SenderId,
                SenderName = sender!.FullName,
                Message = messages.Message,
                CreatedAt = messages.CreatedAt
            };
        }
    }
}
