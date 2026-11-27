using HelpDesk.Application.DTOs.User;

namespace HelpDesk.Application.Interfaces.User
{
    public interface IUserService
    {
        Task<List<UserResponseDto>> GetAllUsers();

        Task<List<UserResponseDto>> GetAllAgents();

        Task UpdateUser(int id, UpdateUserDto dto, int adminId);

        Task UpdateUserStatus(int id, UpdateUserStatusDto dto, int adminId);
    }
}
