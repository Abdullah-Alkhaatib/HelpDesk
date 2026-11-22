
using FluentValidation;
using HelpDesk.Application.DTOs.TicketMessage;

namespace HelpDesk.Application.Validators.TicketMessage
{
    public class SendTicketMessageValidator : AbstractValidator<SendTicketMessageDto>
    {
        public SendTicketMessageValidator()
        {
            RuleFor(x => x.Message)
                .NotEmpty()
                .WithMessage("Message is required.")
                .MaximumLength(2000)
                .WithMessage("Message cannot exceed 2000 characters.");
        }
    }
}
