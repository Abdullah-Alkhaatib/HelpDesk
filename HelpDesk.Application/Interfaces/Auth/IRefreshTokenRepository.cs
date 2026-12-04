using HelpDesk.Domain.Entities;

namespace HelpDesk.Application.Interfaces.Auth
{
    public interface IRefreshTokenRepository
    {
        Task<RefreshToken?> GetByTokenHashAsync(string tokenHash);

        Task AddAsync(RefreshToken refreshToken);

        Task SaveChangesAsync();
    }
}