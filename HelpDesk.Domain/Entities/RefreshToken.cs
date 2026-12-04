
namespace HelpDesk.Domain.Entities
{
    public class RefreshToken
    {
        public int Id { get; set; }

        public string TokenHash { get; set; } = string.Empty; //ما بدنا نخزن الـ Refresh Token الأصلي في قاعدة البيانات؛ نخزن Hash منه، وهذا أفضل أمنياً.

        public DateTime ExpiresAt { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? RevokedAt { get; set; }

        public int UserId { get; set; }

        public User User { get; set; } = null!;
    }
}
