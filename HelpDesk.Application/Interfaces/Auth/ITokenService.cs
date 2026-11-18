namespace HelpDesk.Application.Interfaces.Auth
{
    public interface ITokenService
    {
        string GenerateToken(int userId, string email, string role);
    }
}
