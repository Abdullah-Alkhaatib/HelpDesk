
using FluentValidation;
using HelpDesk.Application.DTOs.User;
using HelpDesk.Application.Interfaces.User;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace HelpDesk.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IValidator<UpdateUserDto> _updateUserValidator;

        public UsersController(
            IUserService userService,
            IValidator<UpdateUserDto> updateUserValidator)
        {
            _userService = userService;
            _updateUserValidator = updateUserValidator;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userService.GetAllUsers();

            return Ok(users);
        }

        [HttpGet("agents")]
        public async Task<IActionResult> GetAllAgents()
        {
            var agents = await _userService.GetAllAgents();

            return Ok(agents);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(int id, UpdateUserDto dto)
        {
            var validationResult = await _updateUserValidator.ValidateAsync(dto);

            if (!validationResult.IsValid)
            {
                return BadRequest(validationResult.Errors);
            }

            var adminId = int.Parse( User.FindFirstValue(ClaimTypes.NameIdentifier)! );

            await _userService.UpdateUser(id, dto, adminId);

            return Ok("User updated successfully.");
        }

        [HttpPatch("{id}/status")]
        public async Task<IActionResult> UpdateUserStatus(int id, UpdateUserStatusDto dto)
        {
            var adminId = int.Parse( User.FindFirstValue(ClaimTypes.NameIdentifier)! );

            await _userService.UpdateUserStatus(id, dto, adminId);

            return Ok("User status updated successfully.");
        }
    }
}
