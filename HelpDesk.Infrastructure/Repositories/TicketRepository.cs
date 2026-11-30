using HelpDesk.Application.DTOs.Ticket;
using HelpDesk.Application.Interfaces.Tickets;
using HelpDesk.Domain.Entities;
using HelpDesk.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace HelpDesk.Infrastructure.Repositories
{
    public class TicketRepository : ITicketRepository
    {
        private readonly HelpDeskDbContext _context;

        public TicketRepository(HelpDeskDbContext context)
        {
            _context = context;
        }

        public async Task<List<Ticket>> GetAllTickets()
        {
            return await _context.Tickets
                .Include(t => t.Customer)
                .Include(t => t.AssignedAgent)
                .Include(t => t.Category)
                .ToListAsync();
        }

        public async Task<Ticket?> GetTicketById(int id)
        {
            return await _context.Tickets
                .Include(t => t.Customer)
                .Include(t => t.AssignedAgent)
                .Include(t => t.Category)
                .FirstOrDefaultAsync(t => t.Id == id);
        }

        public async Task<List<Ticket>> GetTicketsByCustomerId(int customerId)
        {
            return await _context.Tickets
                .Include(t => t.Customer)
                .Include(t => t.AssignedAgent)
                .Include(t => t.Category)
                .Where(t => t.CustomerId == customerId)
                .ToListAsync();
        }

        public async Task<List<Ticket>> GetTicketsByAgentId(int agentId)
        {
            return await _context.Tickets
                .Include(t => t.Customer)
                .Include(t => t.AssignedAgent)
                .Include(t => t.Category)
                .Where(t => t.AssignedAgentId == agentId)
                .ToListAsync();
        }

        public async Task AddTicket(Ticket ticket)
        {
            await _context.Tickets.AddAsync(ticket);
        }

        public Task UpdateTicket(Ticket ticket)
        {
            _context.Tickets.Update(ticket);
            return Task.CompletedTask;
        }

        public async Task SaveChanges()
        {
            await _context.SaveChangesAsync();
        }

        public async Task<(List<Ticket> Tickets, int totalFilteredRecords)> GetFilteredTickets( TicketFilterRequestDto filter, int? customerId = null, int? agentId = null )
        {
            var query = _context.Tickets
                .Include(t => t.Customer)
                .Include(t => t.AssignedAgent)
                .Include(t => t.Category)
                .AsQueryable();

            if (customerId.HasValue)
            {
                query = query.Where(t => t.CustomerId == customerId.Value);
            }

            if (agentId.HasValue)
            {
                query = query.Where(t => t.AssignedAgentId == agentId.Value);
            }

            //if (!string.IsNullOrWhiteSpace(filter.Search))
            //{
            //    query = query.Where(t => t.Title.Contains(filter.Search));
            //}
            if (!string.IsNullOrWhiteSpace(filter.Search))
            {
                query = query.Where(t =>
                    EF.Functions.ILike(t.Title, $"%{filter.Search}%"));
            }

            if (filter.Status.HasValue)
            {
                query = query.Where(t => t.Status == filter.Status.Value);
            }

            if (filter.Priority.HasValue)
            {
                query = query.Where(t => t.Priority == filter.Priority.Value);
            }

            if (filter.CategoryId.HasValue)
            {
                query = query.Where(t => t.CategoryId == filter.CategoryId.Value);
            }

            var totalFilteredRecords = await query.CountAsync();

            var tickets = await query
                .OrderBy(t => t.Id)
                .Skip((filter.CurrentPage - 1) * filter.PageSize)
                .Take(filter.PageSize)
                .ToListAsync();

            return (tickets, totalFilteredRecords);
        }

        public async Task<List<Ticket>> GetRecentTicketsByCustomerId(int customerId)
        {
            return await _context.Tickets
                .Where(t => t.CustomerId == customerId)
                .Include(t => t.Customer)
                .Include(t => t.Category)
                .Include(t => t.AssignedAgent)
                //.OrderByDescending(t => t.CreatedAt)
                .OrderBy(t => t.Id)
                .Take(5)
                .ToListAsync();
        }

        public async Task<List<Ticket>> GetRecentTicketsByAgentId(int agentId)
        {
            return await _context.Tickets
                .Where(t => t.AssignedAgentId == agentId)
                .Include(t => t.Customer)
                .Include(t => t.Category)
                //.OrderByDescending(t => t.CreatedAt)
                .OrderBy(t => t.Id)
                .Take(5)
                .ToListAsync();
        }

        public async Task<List<Ticket>> GetRecentTicketsByAdmin()
        {
            return await _context.Tickets
                .Include(t => t.Customer)
                .Include(t => t.Category)
                .Include(t => t.AssignedAgent)
                //.OrderByDescending(t => t.Id)
                .Take(5)
                .ToListAsync();
        }
    }
}