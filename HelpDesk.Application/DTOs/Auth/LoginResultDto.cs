namespace HelpDesk.Application.DTOs.Auth
{
    public class LoginResultDto
    {
        public AuthResponseDto AuthResponse { get; set; } = null!;

        public string RefreshToken { get; set; } = string.Empty;

        public DateTime RefreshTokenExpiresAt { get; set; }
    }
}