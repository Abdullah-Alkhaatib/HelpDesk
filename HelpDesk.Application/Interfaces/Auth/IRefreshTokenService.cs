namespace HelpDesk.Application.Interfaces.Auth
{
    public interface IRefreshTokenService
    {
        string GenerateToken();

        string HashToken(string token);

        DateTime GetExpiryDate();
    }
}