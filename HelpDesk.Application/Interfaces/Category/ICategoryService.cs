using HelpDesk.Application.DTOs.Category;

namespace HelpDesk.Application.Interfaces
{
    public interface ICategoryService
    {
        Task<List<CategoryResponseDto>> GetAllCategories(bool activeOnly);

        Task<CategoryResponseDto?> GetCategoryById(int id);

        Task CreateCategory(CreateCategoryDto categoryDto);

        Task UpdateCategory(int id, UpdateCategoryDto categoryDto);

        Task DeactivateCategory(int id);

        Task ActivateCategory(int id);
    }
}