using FluentValidation;
using HelpDesk.Application.DTOs.TicketMessage;
using HelpDesk.Application.Interfaces.TicketMessages;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace HelpDesk.API.Controllers
{
    //[Route("api/[controller]")]
    [Route("api/tickets/{ticketId}/messages")]
    [ApiController]
    [Authorize]
    public class TicketMessagesController : ControllerBase
    {
        private readonly ITicketMessageService _ticketMessageService;
        private readonly ITicketService _ticketService;
        private readonly IValidator<SendTicketMessageDto> _sendMessageValidator;

        public TicketMessagesController(ITicketMessageService ticketMessageService, 
            ITicketService ticketService,
            IValidator<SendTicketMessageDto> sendMessageValidator)
        {
            _ticketMessageService = ticketMessageService;
            _ticketService = ticketService;
            _sendMessageValidator = sendMessageValidator;
        }

        [HttpGet]
        public async Task<IActionResult> GetMessagesByTicketId(int ticketId)
        {
            var ticket = await _ticketService.GetTicketById(ticketId);
            if(ticket == null)
            {
                return NotFound("Ticket not found.");
            }

            if (User.IsInRole("Admin"))
            {
                var adminMessages = await _ticketMessageService.GetMessagesByTicketId(ticketId);
                return Ok(adminMessages);
            }

            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            if(User.IsInRole("Customer") && ticket.CustomerId != userId)
            {
                return Forbid();
            }

            if(User.IsInRole("Agent") && ticket.AssignedAgentId != userId)
            {
                return Forbid();
            }

            var messages = await _ticketMessageService.GetMessagesByTicketId(ticketId);
            return Ok(messages);
        }

        [HttpPost]
        public async Task<IActionResult> SendMessage(int ticketId, [FromBody] SendTicketMessageDto dto)
        {
            var validationResult = await _sendMessageValidator.ValidateAsync(dto);
            if (!validationResult.IsValid)
            {
                return BadRequest(validationResult.Errors.Select(e => e.ErrorMessage));
            }

            var ticket = await _ticketService.GetTicketById(ticketId);
            if(ticket == null)
            {
                return NotFound("Ticket not found.");
            }

            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            if(User.IsInRole("Customer") && ticket.CustomerId != userId)
            {
                return Forbid();
            }

            if (User.IsInRole("Agent") && ticket.AssignedAgentId != userId)
            {
                return Forbid();
            }

            if(!User.IsInRole("Customer") && !User.IsInRole("Agent"))
            {
                return Forbid();
            }

            var message = await _ticketMessageService.SendMessage(ticketId, userId, dto);

            return StatusCode(StatusCodes.Status201Created, message);
        }
    }
}
