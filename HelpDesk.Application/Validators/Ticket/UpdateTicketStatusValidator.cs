using FluentValidation;
using HelpDesk.Application.DTOs.Ticket;

namespace HelpDesk.Application.Validators.Ticket
{
    public class UpdateTicketStatusValidator : AbstractValidator<UpdateTicketStatusDto>
    {
        public UpdateTicketStatusValidator()
        {
            RuleFor(x => x.Status)
                .IsInEnum()
                .WithMessage("Invalid ticket status.");
        }
    }
}