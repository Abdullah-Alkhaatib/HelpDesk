using FluentValidation;
using HelpDesk.API.Middleware;
using HelpDesk.API.RealTime;
using HelpDesk.Application.DTOs.Auth;
using HelpDesk.Application.DTOs.Category;
using HelpDesk.Application.DTOs.Ticket;
using HelpDesk.Application.DTOs.TicketMessage;
using HelpDesk.Application.DTOs.User;
using HelpDesk.Application.Interfaces;
using HelpDesk.Application.Interfaces.Auth;
using HelpDesk.Application.Interfaces.Dashboard;
using HelpDesk.Application.Interfaces.Repositories;
using HelpDesk.Application.Interfaces.TicketMessages;
using HelpDesk.Application.Interfaces.Tickets;
using HelpDesk.Application.Interfaces.User;
using HelpDesk.Application.Services;
using HelpDesk.Application.Validators;
using HelpDesk.Application.Validators.Auth;
using HelpDesk.Application.Validators.Category;
using HelpDesk.Application.Validators.Ticket;
using HelpDesk.Application.Validators.TicketMessage;
using HelpDesk.Application.Validators.User;
using HelpDesk.Infrastructure.Persistence;
using HelpDesk.Infrastructure.Repositories;
using HelpDesk.Infrastructure.Security;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
builder.Services.AddSignalR();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
//builder.Services.AddOpenApi();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// PostgreSQL connection
builder.Services.AddDbContext<HelpDeskDbContext>(options =>
options.UseNpgsql(builder.Configuration.GetConnectionString("HelpDeskContext")));

builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IPasswordHasher, PasswordHasher>();
builder.Services.AddScoped<ITokenService, TokenService>();
builder.Services.AddScoped<IAuthService, AuthService>();
// FluentValidation
builder.Services.AddScoped<IValidator<RegisterDto>, RegisterValidator>();
builder.Services.AddScoped<IValidator<LoginDto>, LoginValidator>();
builder.Services.AddScoped<ICategoryRepository, CategoryRepository>(); // عشان السيرفس يقدر يتعامل مع قاعدة البيانات
builder.Services.AddScoped<ICategoryService, CategoryService>(); // عشان الكنترولر يقدر يتعامل مع السيرفس عن طريق constructor injection
// FluentValidation
builder.Services.AddScoped<IValidator<CreateCategoryDto>, CreateCategoryValidator>();
builder.Services.AddScoped<IValidator<UpdateCategoryDto>, UpdateCategoryValidator>();
builder.Services.AddScoped<ITicketRepository, TicketRepository>();
builder.Services.AddScoped<ITicketService, TicketService>();
// Ticket Validators
builder.Services.AddScoped<IValidator<CreateTicketDto>, CreateTicketValidator>();
builder.Services.AddScoped<IValidator<UpdateTicketStatusDto>, UpdateTicketStatusValidator>();
builder.Services.AddScoped<IValidator<AssignTicketAgentDto>, AssignTicketAgentValidator>();
builder.Services.AddScoped<IValidator<UpdateTicketPriorityDto>, UpdateTicketPriorityValidator>();
builder.Services.AddScoped<IValidator<TicketFilterRequestDto>, TicketFilterRequestValidator>();
builder.Services.AddScoped<ITicketMessageRepository, TicketMessageRepository>();
builder.Services.AddScoped<ITicketMessageService, TicketMessageService>();
builder.Services.AddScoped<IValidator<SendTicketMessageDto>, SendTicketMessageValidator>();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IValidator<UpdateUserDto>, UpdateUserValidator>();
builder.Services.AddScoped<IDashboardService, DashboardService>();
builder.Services.AddScoped<IRefreshTokenRepository, RefreshTokenRepository>();
builder.Services.AddScoped<IRefreshTokenService, RefreshTokenService>();

// JWT Authentication
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,

        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],

        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(
                builder.Configuration["Jwt:SecretKey"]!
            )
        )
    };

    options.Events = new JwtBearerEvents
    {
        OnMessageReceived = context =>
        {
            var accessToken = context.Request.Query["access_token"];

            var path = context.HttpContext.Request.Path;

            if (!string.IsNullOrEmpty(accessToken) &&
                path.StartsWithSegments("/ticketChat"))
            {
                context.Token = accessToken;
            }

            return Task.CompletedTask;
        }
    };
});

// React 
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", builder =>
    {
        builder.WithOrigins(
            "http://localhost:3000",
            "https://helpddesk.netlify.app"
            )
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials();
    });
});

var app = builder.Build();

app.UseMiddleware<GlobalExceptionMiddleware>();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    //app.MapOpenApi();
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowReactApp");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.MapHub<TicketChat>("/ticketChat");

app.Run();
