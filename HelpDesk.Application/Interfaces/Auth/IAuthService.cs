using HelpDesk.Application.DTOs.Auth;

namespace HelpDesk.Application.Interfaces.Auth
{
    public interface IAuthService
    {
        Task Register(RegisterDto registerDto);

        Task<LoginResultDto> Login(LoginDto loginDto);

        Task<LoginResultDto> RefreshToken(string refreshToken);
    }
}