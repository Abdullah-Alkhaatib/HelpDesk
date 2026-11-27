using HelpDesk.Domain.Entities;

public interface IUserRepository
{
    Task<User?> GetByEmailAsync(string email);

    Task<User?> GetByIdAsync(int id);

    Task<List<User>> GetAllAsync();

    Task<bool> ExistsByEmailAsync(string email, int? excludeId = null);

    Task AddAsync(User user);

    Task SaveChangesAsync();
}