using FluentValidation;
using HelpDesk.Application.DTOs.Ticket;
using HelpDesk.Application.Validators.Ticket;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace HelpDesk.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class TicketsController : ControllerBase
    {
        private readonly ITicketService _ticketService;
        private readonly IValidator<CreateTicketDto> _createTicketValidator;
        private readonly IValidator<AssignTicketAgentDto> _assignTicketAgentValidator;
        private readonly IValidator<UpdateTicketStatusDto> _updateTicketStatusValidator;
        private readonly IValidator<UpdateTicketPriorityDto> _updateTicketPriorityValidator;
        private readonly IValidator<TicketFilterRequestDto> _ticketFilterRequestValidator;

        public TicketsController(
            ITicketService ticketService,
            IValidator<CreateTicketDto> createTicketValidator,
            IValidator<AssignTicketAgentDto> assignTicketAgentValidator,
            IValidator<UpdateTicketStatusDto> updateTicketStatusValidator,
            IValidator<UpdateTicketPriorityDto> updateTicketPriorityValidator,
            IValidator<TicketFilterRequestDto> ticketFilterRequestValidator)
        {
            _ticketService = ticketService;
            _createTicketValidator = createTicketValidator;
            _assignTicketAgentValidator = assignTicketAgentValidator;
            _updateTicketStatusValidator = updateTicketStatusValidator;
            _updateTicketPriorityValidator = updateTicketPriorityValidator;
            _ticketFilterRequestValidator = ticketFilterRequestValidator;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllTickets([FromQuery] TicketFilterRequestDto filter)
        {
            var validationResult = await _ticketFilterRequestValidator.ValidateAsync(filter);
            if (!validationResult.IsValid)
            {
                return BadRequest(validationResult.Errors.Select(e => e.ErrorMessage));
            }

            int? customerId = null;
            int? agentId = null;
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            if (User.IsInRole("Customer"))
            {
                customerId = userId;
            }
            else if(User.IsInRole("Agent"))
            {
                agentId = userId;
            }

            var tickets = await _ticketService.GetFilteredTickets(
                filter,
                customerId,
                agentId);

            return Ok(tickets);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetTicketById(int id)
        {
            var ticket = await _ticketService.GetTicketById(id);

            if (ticket == null)
            {
                return NotFound("Ticket not found.");
            }

            if (User.IsInRole("Admin"))
            {
                return Ok(ticket);
            }

            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            if (User.IsInRole("Customer") && ticket.CustomerId == userId)
            {
                return Ok(ticket);
            }

            if (User.IsInRole("Agent") && ticket.AssignedAgentId == userId)
            {
                return Ok(ticket);
            }

            return Forbid();
        }

        [HttpPost]
        [Authorize(Roles = "Customer")]
        public async Task<IActionResult> CreateTicket(CreateTicketDto createTicketDto)
        {
            var validationResult = await _createTicketValidator.ValidateAsync(createTicketDto);

            if (!validationResult.IsValid)
            {
                return BadRequest(validationResult.Errors);
            }

            var customerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            await _ticketService.CreateTicket(createTicketDto, customerId);

            return StatusCode(201, "Ticket created successfully.");
        }

        [HttpPut("{id}/assign")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> AssignAgent(int id, AssignTicketAgentDto assignTicketAgentDto)
        {
            var validationResult = await _assignTicketAgentValidator.ValidateAsync(assignTicketAgentDto);
            if (!validationResult.IsValid)
            {
                return BadRequest(validationResult.Errors);
            }

            await _ticketService.AssignAgent(id, assignTicketAgentDto.AgentId);

            return Ok("Agent assigned successfully.");
        }

        [HttpPut("{id}/status")]
        [Authorize(Roles = "Admin,Agent")]
        public async Task<IActionResult> UpdateTicketStatus( int id, UpdateTicketStatusDto updateTicketStatusDto)
        {
            var validationResult = await _updateTicketStatusValidator.ValidateAsync(updateTicketStatusDto);

            if (!validationResult.IsValid)
            {
                return BadRequest(validationResult.Errors);
            }

            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var isAdmin = User.IsInRole("Admin");

            await _ticketService.UpdateTicketStatus(
                id,
                updateTicketStatusDto.Status,
                userId,
                isAdmin);

            return Ok("Ticket status updated successfully.");
        }

        [HttpPut("{id}/priority")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateTicketPriority(int id, UpdateTicketPriorityDto dto)
        {
            var validationResult = await _updateTicketPriorityValidator.ValidateAsync(dto);

            if (!validationResult.IsValid)
            {
                return BadRequest(validationResult.Errors);
            }

            await _ticketService.UpdateTicketPriority(id, dto.Priority);

            return Ok("Ticket priority updated successfully.");
        }
    }
} 