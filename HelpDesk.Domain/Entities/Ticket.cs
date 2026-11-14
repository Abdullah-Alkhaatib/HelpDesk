

using HelpDesk.Domain.Enums;

namespace HelpDesk.Domain.Entities
{
    public class Ticket
    {
        public int Id { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public int CustomerId { get; set; }

        public int? AssignedAgentId { get; set; }

        public int CategoryId { get; set; }

        public TicketStatus Status { get; set; } = TicketStatus.Open;

        public TicketPriority Priority { get; set; } = TicketPriority.Medium;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        public DateTime? ResolvedAt { get; set; }

        // Navigation properties
        public User Customer { get; set; } = null!;
        public User? AssignedAgent { get; set; }
        public Category Category { get; set; } = null!;
        public ICollection<TicketMessage> Messages { get; set; } = new List<TicketMessage>();
    }
}