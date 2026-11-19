using FluentValidation;
using HelpDesk.Application.DTOs.Ticket;

namespace HelpDesk.Application.Validators.Ticket
{
    public class AssignTicketAgentValidator : AbstractValidator<AssignTicketAgentDto>
    {
        public AssignTicketAgentValidator()
        {
            RuleFor(x => x.AgentId)
                .GreaterThan(0)
                .WithMessage("A valid agent ID is required.");
        }
    }
}