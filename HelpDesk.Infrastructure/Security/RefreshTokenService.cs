using HelpDesk.Application.Interfaces.Auth;
using System.Security.Cryptography;
using Microsoft.Extensions.Configuration;

namespace HelpDesk.Infrastructure.Security
{
    public class RefreshTokenService : IRefreshTokenService
    {
        private readonly IConfiguration _configuration;

        public RefreshTokenService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public string GenerateToken()
        {
            var randomBytes = RandomNumberGenerator.GetBytes(64);

            return Convert.ToBase64String(randomBytes);
        }

        public string HashToken(string token)
        {
            var tokenBytes = System.Text.Encoding.UTF8.GetBytes(token);

            var hashBytes = SHA256.HashData(tokenBytes);

            return Convert.ToBase64String(hashBytes);
        }

        public DateTime GetExpiryDate()
        {
            var expiryDays = double.Parse(
                _configuration["Jwt:RefreshTokenExpiryInDays"]!
            );

            return DateTime.UtcNow.AddDays(expiryDays);
        }
    }
}