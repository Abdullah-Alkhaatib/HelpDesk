using FluentValidation;
using HelpDesk.Application.DTOs.TicketMessage;
using HelpDesk.Application.Interfaces.TicketMessages;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;
using System.Security.Claims;

namespace HelpDesk.API.RealTime
{
    [Authorize]
    public class TicketChat : Hub
    {
        private readonly ITicketService _ticketService;
        private readonly ITicketMessageService _ticketMessageService;
        private readonly IValidator<SendTicketMessageDto> _sendMessageValidator;

        public TicketChat(ITicketService ticketService,
            ITicketMessageService ticketMessageService,
            IValidator<SendTicketMessageDto> sendMessageValidator)
        {
            _ticketService = ticketService;
            _ticketMessageService = ticketMessageService;
            _sendMessageValidator = sendMessageValidator;
        }

        public async Task JoinTicket(int ticketId)
        {
            var ticket = await _ticketService.GetTicketById(ticketId);
            if (ticket == null)
            {
                throw new HubException("Ticket not found.");
            }

            // Get current user ID
            var userId = int.Parse(Context.User!.FindFirstValue(ClaimTypes.NameIdentifier)!);

            if(Context.User.IsInRole("Customer") && ticket.CustomerId != userId)
            {
                throw new HubException("You are not allowed to access this ticket.");
            }

            if (Context.User.IsInRole("Agent") && ticket.AssignedAgentId != userId)
            {
                throw new HubException("You are not allowed to access this ticket.");
            }

            if(!Context.User.IsInRole("Customer") && !Context.User.IsInRole("Agent") && !Context.User.IsInRole("Admin"))
            {
                throw new HubException("You are not allowed to access this ticket.");
            }

            // Join ticket room
            await Groups.AddToGroupAsync(Context.ConnectionId, $"ticket-{ticketId}");
            Context.Items[$"joined-ticket-{ticketId}"] = true; // يعني ان المستخدم دخل على الشات الخاص بالتذكرة هاي
        }

        public async Task SendMessage(int ticketId, string message)
        {
            if (!Context.Items.ContainsKey($"joined-ticket-{ticketId}"))
            {
                throw new HubException("You must join the ticket chat first.");
            }

            var ticket = await _ticketService.GetTicketById(ticketId);
            if (ticket == null)
            {
                throw new HubException("Ticket not found.");
            }

            var userId = int.Parse(Context.User!.FindFirstValue(ClaimTypes.NameIdentifier)!);

            if (Context.User.IsInRole("Customer") && ticket.CustomerId != userId)
            {
                throw new HubException("You are not allowed to access this ticket.");
            }

            if (Context.User.IsInRole("Agent") && ticket.AssignedAgentId != userId)
            {
                throw new HubException("You are not allowed to access this ticket.");
            }

            if (!Context.User.IsInRole("Customer") && !Context.User.IsInRole("Agent"))
            {
                throw new HubException("You are not allowed to access this ticket.");
            }

            var messageDto = new SendTicketMessageDto
            {
                Message = message
            };

            var validationResult = await _sendMessageValidator.ValidateAsync(messageDto);
            if (!validationResult.IsValid)
            {
                throw new HubException(string.Join(", ", validationResult.Errors.Select(e => e.ErrorMessage)));
            }

            var savedMessage = await _ticketMessageService.SendMessage(
                ticketId,
                userId,
                messageDto
                );

            await Clients.Group($"ticket-{ticketId}").SendAsync("ReceiveMessage", savedMessage);
        }
    }
}
