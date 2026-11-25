using HelpDesk.Application.DTOs.Category;
using HelpDesk.Application.Interfaces;
using HelpDesk.Application.Interfaces.Repositories;
using HelpDesk.Domain.Entities;

namespace HelpDesk.Application.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly ICategoryRepository _categoryRepository;

        public CategoryService(ICategoryRepository categoryRepository)
        {
            _categoryRepository = categoryRepository;
        }

        public async Task<List<CategoryResponseDto>> GetAllCategories(bool activeOnly)
        {
            var categories = await _categoryRepository.GetAllCategories(activeOnly);

            return categories.Select(c => new CategoryResponseDto
            {
                Id = c.Id,
                Name = c.Name,
                Description = c.Description,
                IsActive = c.IsActive
            }).ToList();
        }

        public async Task<CategoryResponseDto?> GetCategoryById(int id)
        {
            var category = await _categoryRepository.GetCategoryById(id);
            if(category == null)
            {
                return null;
            }

            return new CategoryResponseDto
            {
                Id = category.Id,
                Name = category.Name,
                Description = category.Description,
                IsActive = category.IsActive
            };
        }

        public async Task CreateCategory(CreateCategoryDto createCategorydto)
        {
            var exists = await _categoryRepository.ExistsByName(createCategorydto.Name);
            if (exists)
            {
                throw new InvalidOperationException("Category name already exists.");
            }

            var category = new Category
            {
                Name = createCategorydto.Name,
                Description = createCategorydto.Description
            };

            await _categoryRepository.AddCategory(category);
            await _categoryRepository.SaveChanges();
        }

        public async Task UpdateCategory(int id, UpdateCategoryDto updateCategoryDto)
        {
            var category = await _categoryRepository.GetCategoryById(id);
            if (category == null)
            {
                throw new KeyNotFoundException("Category not found.");
            }

            var exists = await _categoryRepository.ExistsByName(updateCategoryDto.Name, id);
            if (exists)
            {
                throw new InvalidOperationException("Category name already exists.");
            }

            category.Name = updateCategoryDto.Name;
            category.Description = updateCategoryDto.Description;

            await _categoryRepository.SaveChanges();
        }

        public async Task DeactivateCategory(int id)
        {
            var category = await _categoryRepository.GetCategoryById(id);
            if (category == null)
            {
                throw new KeyNotFoundException("Category not found.");
            }

            if(!category.IsActive)
            {
                throw new InvalidOperationException("Category is already deactivated.");
            }

            category.IsActive = false;

            await _categoryRepository.SaveChanges();
        }

        public async Task ActivateCategory(int id)
        {
            var category = await _categoryRepository.GetCategoryById(id);
            if(category == null)
            {
                throw new KeyNotFoundException("Category not found.");
            }

            if (category.IsActive)
            {
                throw new InvalidOperationException("Category is already active.");
            }

            category.IsActive = true;
            await _categoryRepository.SaveChanges();
        }
    }
}
