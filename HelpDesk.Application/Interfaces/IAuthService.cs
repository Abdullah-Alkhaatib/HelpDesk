using HelpDesk.Application.DTOs;

namespace HelpDesk.Application.Interfaces
{
    public interface IAuthService
    {
        Task Register(RegisterDto registerDto);

        Task<AuthResponseDto> Login(LoginDto loginDto);
    }
}