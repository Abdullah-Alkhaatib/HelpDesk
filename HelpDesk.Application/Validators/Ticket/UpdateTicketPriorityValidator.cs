using FluentValidation;
using HelpDesk.Application.DTOs.Ticket;


namespace HelpDesk.Application.Validators.Ticket
{
    public class UpdateTicketPriorityValidator : AbstractValidator<UpdateTicketPriorityDto>
    {
        public UpdateTicketPriorityValidator()
        {
            RuleFor(x => x.Priority)
                .IsInEnum()
                .WithMessage("Invalid ticket priority.");
        }
    }
}
