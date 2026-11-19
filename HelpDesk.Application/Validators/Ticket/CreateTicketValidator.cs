using FluentValidation;
using HelpDesk.Application.DTOs.Ticket;

namespace HelpDesk.Application.Validators.Ticket
{
    public class CreateTicketValidator : AbstractValidator<CreateTicketDto>
    {
        public CreateTicketValidator()
        {
            RuleFor(x => x.Title)
                .NotEmpty().WithMessage("Ticket title is required.")
                .MaximumLength(150).WithMessage("Ticket title cannot exceed 150 characters.");

            RuleFor(x => x.Description)
                .NotEmpty().WithMessage("Ticket description is required.");

            RuleFor(x => x.CategoryId)
                .GreaterThan(0).WithMessage("A valid category is required.");

            RuleFor(x => x.Priority)
                .IsInEnum().WithMessage("Invalid ticket priority.");
        }
    }
}