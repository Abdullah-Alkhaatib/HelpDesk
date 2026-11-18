using HelpDesk.Domain.Entities;

namespace HelpDesk.Application.Interfaces.Auth
{
    public interface IUserRepository
    {
        Task<User?> GetByEmailAsync(string email);

        Task AddAsync(User user);

        Task SaveChangesAsync();
    }
}
