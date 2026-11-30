using HelpDesk.Application.DTOs.Ticket;
using HelpDesk.Application.Interfaces.Repositories;
using HelpDesk.Application.Interfaces.Tickets;
using HelpDesk.Domain.Entities;
using HelpDesk.Domain.Enums;

namespace HelpDesk.Application.Services
{
    public class TicketService : ITicketService
    {
        private readonly ITicketRepository _ticketRepository;
        private readonly ICategoryRepository _categoryRepository;
        private readonly IUserRepository _userRepository;

        public TicketService(
            ITicketRepository ticketRepository,
            ICategoryRepository categoryRepository,
            IUserRepository userRepository)
        {
            _ticketRepository = ticketRepository;
            _categoryRepository = categoryRepository;
            _userRepository = userRepository;
        }

        public async Task<List<TicketResponseDto>> GetAllTickets()
        {
            var tickets = await _ticketRepository.GetAllTickets();

            return tickets.Select(t => new TicketResponseDto
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                CustomerId = t.CustomerId,
                CustomerName = t.Customer.FullName,
                CustomerEmail = t.Customer.Email,
                AssignedAgentId = t.AssignedAgentId,
                AssignedAgentName = t.AssignedAgent?.FullName,
                CategoryId = t.CategoryId,
                CategoryName = t.Category.Name,
                Status = t.Status,
                Priority = t.Priority,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                ResolvedAt = t.ResolvedAt
            }).ToList();
        }

        public async Task<TicketResponseDto?> GetTicketById(int id)
        {
            var ticket = await _ticketRepository.GetTicketById(id);

            if (ticket == null)
                return null;

            return new TicketResponseDto
            {
                Id = ticket.Id,
                Title = ticket.Title,
                Description = ticket.Description,
                CustomerId = ticket.CustomerId,
                CustomerName = ticket.Customer.FullName,
                CustomerEmail = ticket.Customer.Email,
                AssignedAgentId = ticket.AssignedAgentId,
                AssignedAgentName = ticket.AssignedAgent?.FullName,
                CategoryId = ticket.CategoryId,
                CategoryName = ticket.Category.Name,
                Status = ticket.Status,
                Priority = ticket.Priority,
                CreatedAt = ticket.CreatedAt,
                UpdatedAt = ticket.UpdatedAt,
                ResolvedAt = ticket.ResolvedAt
            };
        }

        public async Task<List<TicketResponseDto>> GetTicketsByCustomerId(int customerId)
        {
            var tickets = await _ticketRepository.GetTicketsByCustomerId(customerId);

            return tickets.Select(t => new TicketResponseDto
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                CustomerId = t.CustomerId,
                CustomerName = t.Customer.FullName,
                CustomerEmail = t.Customer.Email,
                AssignedAgentId = t.AssignedAgentId,
                AssignedAgentName = t.AssignedAgent?.FullName,
                CategoryId = t.CategoryId,
                CategoryName = t.Category.Name,
                Status = t.Status,
                Priority = t.Priority,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                ResolvedAt = t.ResolvedAt
            }).ToList();
        }

        public async Task<List<TicketResponseDto>> GetTicketsByAgentId(int agentId)
        {
            var tickets = await _ticketRepository.GetTicketsByAgentId(agentId);

            return tickets.Select(t => new TicketResponseDto
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                CustomerId = t.CustomerId,
                CustomerName = t.Customer.FullName,
                CustomerEmail = t.Customer.Email,
                AssignedAgentId = t.AssignedAgentId,
                AssignedAgentName = t.AssignedAgent?.FullName,
                CategoryId = t.CategoryId,
                CategoryName = t.Category.Name,
                Status = t.Status,
                Priority = t.Priority,
                CreatedAt = t.CreatedAt,
                UpdatedAt = t.UpdatedAt,
                ResolvedAt = t.ResolvedAt
            }).ToList();
        }

        public async Task CreateTicket(CreateTicketDto createTicketDto, int customerId)
        {
            var category = await _categoryRepository.GetCategoryById(createTicketDto.CategoryId);

            if (category == null || !category.IsActive)
                throw new KeyNotFoundException("Category not found or inactive.");

            var ticket = new Ticket
            {
                Title = createTicketDto.Title,
                Description = createTicketDto.Description,
                CustomerId = customerId,
                CategoryId = createTicketDto.CategoryId,
                Priority = createTicketDto.Priority
            };

            await _ticketRepository.AddTicket(ticket);
            await _ticketRepository.SaveChanges();
        }

        public async Task AssignAgent(int ticketId, int agentId)
        {
            var ticket = await _ticketRepository.GetTicketById(ticketId);

            if (ticket == null)
                throw new KeyNotFoundException("Ticket not found.");

            var agent = await _userRepository.GetByIdAsync(agentId);

            if (agent == null || agent.Role != "Agent" || !agent.IsActive)
                throw new KeyNotFoundException("Active agent not found.");

            ticket.AssignedAgentId = agentId;
            ticket.UpdatedAt = DateTime.UtcNow;

            await _ticketRepository.UpdateTicket(ticket);
            await _ticketRepository.SaveChanges();
        }

        public async Task UpdateTicketStatus(int ticketId, TicketStatus status, int userId, bool isAdmin)
        {
            var ticket = await _ticketRepository.GetTicketById(ticketId);
            if (ticket == null)
            {
                throw new KeyNotFoundException("Ticket not found.");
            }

            if(!isAdmin && ticket.AssignedAgentId != userId)
            {
                throw new UnauthorizedAccessException("You are not allowed to update this ticket.");
            }

            ticket.Status = status;
            ticket.UpdatedAt = DateTime.UtcNow;

            if (status == TicketStatus.Resolved)
            {
                ticket.ResolvedAt = DateTime.UtcNow;
            } else
            {
                ticket.ResolvedAt = null;
            }

            await _ticketRepository.UpdateTicket(ticket);
            await _ticketRepository.SaveChanges();
        }

        public async Task UpdateTicketPriority(int ticketId, TicketPriority priority)
        {
            var ticket = await _ticketRepository.GetTicketById(ticketId);

            if (ticket == null)
            {
                throw new KeyNotFoundException("Ticket not found.");
            }

            ticket.Priority = priority;
            ticket.UpdatedAt = DateTime.UtcNow;

            await _ticketRepository.UpdateTicket(ticket);
            await _ticketRepository.SaveChanges();
        }

        public async Task<PagedTicketResponseDto> GetFilteredTickets(
    TicketFilterRequestDto filter,
    int? customerId = null,
    int? agentId = null)
        {
            var result = await _ticketRepository.GetFilteredTickets(
                filter,
                customerId,
                agentId);

            return new PagedTicketResponseDto
            {
                Tickets = result.Tickets.Select(t => new TicketResponseDto
                {
                    Id = t.Id,
                    Title = t.Title,
                    Description = t.Description,
                    CustomerId = t.CustomerId,
                    CustomerName = t.Customer.FullName,
                    CustomerEmail = t.Customer.Email,
                    AssignedAgentId = t.AssignedAgentId,
                    AssignedAgentName = t.AssignedAgent?.FullName,
                    CategoryId = t.CategoryId,
                    CategoryName = t.Category.Name,
                    Status = t.Status,
                    Priority = t.Priority,
                    CreatedAt = t.CreatedAt,
                    UpdatedAt = t.UpdatedAt,
                    ResolvedAt = t.ResolvedAt
                }).ToList(),

                CurrentPage = filter.CurrentPage,
                PageSize = filter.PageSize,
                totalFilteredRecords = result.totalFilteredRecords,
                TotalPages = (int)Math.Ceiling((double)result.totalFilteredRecords / filter.PageSize)
            };
        }
    }
}