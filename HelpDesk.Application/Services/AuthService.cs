using HelpDesk.Application.DTOs.Auth;
using HelpDesk.Application.Interfaces.Auth;
using HelpDesk.Domain.Entities;

namespace HelpDesk.Application.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUserRepository _userRepository;
        private readonly IPasswordHasher _passwordHasher;
        private readonly ITokenService _tokenService;
        private readonly IRefreshTokenRepository _refreshTokenRepository;
        private readonly IRefreshTokenService _refreshTokenService;

        public AuthService(
            IUserRepository userRepository,
            IPasswordHasher passwordHasher,
            ITokenService tokenService,
            IRefreshTokenRepository refreshTokenRepository,
            IRefreshTokenService refreshTokenService
        )
        {
            _userRepository = userRepository;
            _passwordHasher = passwordHasher;
            _tokenService = tokenService;
            _refreshTokenRepository = refreshTokenRepository;
            _refreshTokenService = refreshTokenService;
        }

        public async Task Register(RegisterDto registerDto)
        {
            var existingUser = await _userRepository.GetByEmailAsync(registerDto.Email);

            if (existingUser != null)
            {
                throw new InvalidOperationException("Email is already registered.");
            }

            var user = new User
            {
                FullName = registerDto.FullName,
                Email = registerDto.Email,
                PasswordHash = _passwordHasher.HashPassword(registerDto.Password),
                Role = "Customer"
            };

            await _userRepository.AddAsync(user);
            await _userRepository.SaveChangesAsync();
        }

        public async Task<LoginResultDto> Login(LoginDto loginDto)
        {
            var user = await _userRepository.GetByEmailAsync(loginDto.Email);

            if (user == null || !_passwordHasher.VerifyPassword(loginDto.Password, user.PasswordHash))
            {
                throw new UnauthorizedAccessException("Invalid email or password.");
            }

            if (!user.IsActive)
            {
                throw new UnauthorizedAccessException("This account is inactive.");
            }

            var token = _tokenService.GenerateToken(
                user.Id,
                user.Email,
                user.Role
            );

            var refreshTokenExpiry = _refreshTokenService.GetExpiryDate();
            var refreshToken = _refreshTokenService.GenerateToken();
            var refreshTokenEntity = new RefreshToken
            {
                TokenHash = _refreshTokenService.HashToken(refreshToken),
                ExpiresAt = refreshTokenExpiry,
                UserId = user.Id
            };

            await _refreshTokenRepository.AddAsync(refreshTokenEntity);
            await _refreshTokenRepository.SaveChangesAsync();

            return new LoginResultDto
            {
                AuthResponse = new AuthResponseDto
                {
                    Id = user.Id,
                    FullName = user.FullName,
                    Email = user.Email,
                    Role = user.Role,
                    Token = token
                },
                RefreshToken = refreshToken,
                RefreshTokenExpiresAt = refreshTokenExpiry
            };
        }

        public async Task<LoginResultDto> RefreshToken(string refreshToken)
        {
            var tokenHash = _refreshTokenService.HashToken(refreshToken);

            var storedToken = await _refreshTokenRepository.GetByTokenHashAsync(tokenHash);

            if (storedToken == null || storedToken.RevokedAt != null || storedToken.ExpiresAt <= DateTime.UtcNow)
            {
                throw new UnauthorizedAccessException("Invalid or expired refresh token.");
            }

            if (!storedToken.User.IsActive)
            {
                throw new UnauthorizedAccessException("This account is inactive.");
            }

            // Revoke the old refresh token
            storedToken.RevokedAt = DateTime.UtcNow;

            // Generate a new access token
            var accessToken = _tokenService.GenerateToken(
                storedToken.User.Id,
                storedToken.User.Email,
                storedToken.User.Role
            );

            // Generate a new refresh token (rotation)
            var newRefreshToken = _refreshTokenService.GenerateToken();

            var newRefreshTokenEntity = new RefreshToken
            {
                TokenHash = _refreshTokenService.HashToken(newRefreshToken),
                ExpiresAt = _refreshTokenService.GetExpiryDate(),
                UserId = storedToken.User.Id
            };

            await _refreshTokenRepository.AddAsync(newRefreshTokenEntity);
            await _refreshTokenRepository.SaveChangesAsync();

            return new LoginResultDto
            {
                AuthResponse = new AuthResponseDto
                {
                    Id = storedToken.User.Id,
                    FullName = storedToken.User.FullName,
                    Email = storedToken.User.Email,
                    Role = storedToken.User.Role,
                    Token = accessToken
                },
                RefreshToken = newRefreshToken,
                RefreshTokenExpiresAt = newRefreshTokenEntity.ExpiresAt
            };
        }
    }
}
