using FluentValidation;
using HelpDesk.Application.DTOs.Category;
using HelpDesk.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HelpDesk.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class CategoriesController : ControllerBase
    {
        private readonly ICategoryService _categoryService;
        private readonly IValidator<CreateCategoryDto> _createCategoryValidator;
        private readonly IValidator<UpdateCategoryDto> _updateCategoryValidator;

        public CategoriesController(ICategoryService categoryService, IValidator<CreateCategoryDto> createCategoryValidator, IValidator<UpdateCategoryDto> updateCategoryValidator)
        {
            _categoryService = categoryService;
            _createCategoryValidator = createCategoryValidator;
            _updateCategoryValidator = updateCategoryValidator;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllCategories()
        {
            var activeOnly = !User.IsInRole("Admin"); 

            var categories = await _categoryService.GetAllCategories(activeOnly);

            return Ok(categories);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetCategoryById(int id)
        {
            var category = await _categoryService.GetCategoryById(id);
            if (category == null)
            {
                return NotFound("Category not found");
            }
            
            if(!User.IsInRole("Admin") && !category.IsActive)
            {
                return NotFound("Category not found");
            }

            return Ok(category);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateCategory([FromBody] CreateCategoryDto createCategoryDto)
        {
            var validationResult = await _createCategoryValidator.ValidateAsync(createCategoryDto);
            if (!validationResult.IsValid)
            {
                return BadRequest(validationResult.Errors);
            }

            await _categoryService.CreateCategory(createCategoryDto);

            return StatusCode(201, "Category created successfully.");
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdateCategory(int id, [FromBody] UpdateCategoryDto updateCategoryDto)
        {
            var validationResult = await _updateCategoryValidator.ValidateAsync(updateCategoryDto);
            if (!validationResult.IsValid)
            {
                return BadRequest(validationResult.Errors);
            }

            await _categoryService.UpdateCategory(id, updateCategoryDto);

            return Ok("Category updated successfully.");
        }

        [HttpPatch("{id}/deactivate")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeactivateCategory(int id)
        {
            await _categoryService.DeactivateCategory(id);

            return Ok("Category deactivated successfully.");
        }

        [HttpPatch("{id}/activate")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> ActivateCategory(int id)
        {
            await _categoryService.ActivateCategory(id);

            return Ok("Category activated successfully.");
        }
    }
}
