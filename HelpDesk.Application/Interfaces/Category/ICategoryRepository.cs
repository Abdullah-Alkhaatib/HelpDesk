using HelpDesk.Domain.Entities;

namespace HelpDesk.Application.Interfaces.Repositories
{
    public interface ICategoryRepository
    {
        Task<List<Category>> GetAllCategories(bool activeOnly);

        Task<Category?> GetCategoryById(int id);

        Task<bool> ExistsByName(string name, int? excludeId = null);

        Task AddCategory(Category category);

        Task SaveChanges();
    }
}
