using HelpDesk.Application.DTOs.User;
using HelpDesk.Application.Interfaces.User;

public class UserService : IUserService
{
    private readonly IUserRepository _userRepository;

    public UserService(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<List<UserResponseDto>> GetAllUsers()
    {
        var users = await _userRepository.GetAllAsync();

        return users.Select(user => new UserResponseDto
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email,
            Role = user.Role,
            CreatedAt = user.CreatedAt,
            IsActive = user.IsActive
        }).ToList();
    }

    public async Task<List<UserResponseDto>> GetAllAgents()
    {
        var agents = await _userRepository.GetAllAsync();

        return agents
            .Where(agent => agent.Role == "Agent")
            .Select(agent => new UserResponseDto
            {
                Id = agent.Id,
                FullName = agent.FullName,
                Email = agent.Email,
                Role = agent.Role,
                CreatedAt = agent.CreatedAt,
                IsActive = agent.IsActive
            }).ToList();
    }

    public async Task UpdateUser(int id, UpdateUserDto dto, int adminId)
    {
        var user = await _userRepository.GetByIdAsync(id);

        if (user == null)
        {
            throw new KeyNotFoundException("User not found.");
        }

        // Prevent editing Admin accounts
        if (user.Role == "Admin")
        {
            throw new InvalidOperationException("Admin accounts cannot be edited.");
        }

        // Only Customer and Agent roles are allowed
        var allowedRoles = new[] { "Agent", "Customer" };

        if (!allowedRoles.Contains(dto.Role))
        {
            throw new InvalidOperationException("Invalid user role.");
        }

        // Check duplicate email
        if (await _userRepository.ExistsByEmailAsync(dto.Email, id))
        {
            throw new InvalidOperationException("Email already exists.");
        }

        user.FullName = dto.FullName.Trim();
        user.Email = dto.Email.Trim();
        user.Role = dto.Role;

        await _userRepository.SaveChangesAsync();
    }

    public async Task UpdateUserStatus(int id, UpdateUserStatusDto dto, int adminId)
    {
        var user = await _userRepository.GetByIdAsync(id);

        if (user == null)
        {
            throw new KeyNotFoundException("User not found.");
        }

        if (user.Role == "Admin")
        {
            throw new InvalidOperationException("Admin accounts cannot be modified.");
        }

        if (id == adminId && !dto.IsActive)
        {
            throw new InvalidOperationException("You cannot deactivate your own account.");
        }

        user.IsActive = dto.IsActive;

        await _userRepository.SaveChangesAsync();
    }
}
