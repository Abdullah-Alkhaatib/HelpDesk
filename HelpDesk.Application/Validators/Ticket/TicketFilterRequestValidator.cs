
using FluentValidation;
using HelpDesk.Application.DTOs.Ticket;
using HelpDesk.Domain.Enums;

namespace HelpDesk.Application.Validators.Ticket
{
    public class TicketFilterRequestValidator : AbstractValidator<TicketFilterRequestDto>
    {
        public TicketFilterRequestValidator()
        {
            RuleFor(x => x.CurrentPage)
                .GreaterThanOrEqualTo(1)
                .WithMessage("Page number must be at least 1.");

            RuleFor(x => x.PageSize)
                .GreaterThan(0)
                .LessThanOrEqualTo(100)
                .WithMessage("Page size must be between 1 and 100.");

            RuleFor(x => x.CategoryId)
                .GreaterThan(0)
                .When(x => x.CategoryId.HasValue)
                .WithMessage("Category ID must be greater than 0.");

            RuleFor(x => x.Status)
                .IsInEnum()
                .When(x => x.Status.HasValue)
                .WithMessage("Invalid ticket status.");

            RuleFor(x => x.Priority)
                .IsInEnum()
                .When(x => x.Priority.HasValue)
                .WithMessage("Invalid ticket priority.");
        }
    }
}
