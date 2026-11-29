using HelpDesk.Application.Interfaces.Dashboard;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace HelpDesk.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService _dashboardService;

        public DashboardController(IDashboardService dashboardService)
        {
            _dashboardService = dashboardService;
        }

        [HttpGet("stats")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetDashboardStats()
        {
            var stats = await _dashboardService.GetDashboardStats();

            return Ok(stats);
        }

        [HttpGet("user-stats")]
        [Authorize(Roles = "Agent,Customer")]
        public async Task<IActionResult> GetUserDashboardStats()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            var role = User.FindFirst(ClaimTypes.Role)!.Value;

            var stats = await _dashboardService.GetUserDashboardStats(userId, role);

            return Ok(stats);
        }

        [HttpGet("recent-tickets")]
        [Authorize(Roles = "Admin,Agent,Customer")]
        public async Task<IActionResult> GetRecentTickets()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
            var role = User.FindFirst(ClaimTypes.Role)!.Value;

            var tickets = await _dashboardService.GetRecentTickets(userId, role);

            return Ok(tickets);
        }
    }
}