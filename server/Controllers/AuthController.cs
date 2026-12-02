using System.IdentityModel.Tokens.Jwt;
using Colmex.Models;
using Colmex.Repositories;
using Colmex.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Colmex.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController(
        IAuthService authService,
        ITokenService tokenService,
        IUserRepository users,
        IWebHostEnvironment env) : ControllerBase
    {

        [HttpPost("register")]
        public async Task<ActionResult<UserDto>> Register(RegisterUserDto user, CancellationToken ct)
        {
            var created = await authService.RegisterAsync(user, ct);

            if (created is null)
            {
                return Conflict(new { message = "An account with this email already exists." });
            }

            SetAuthCookie(created);
            return StatusCode(StatusCodes.Status201Created, created);
        }

     
        [HttpPost("login")]
        public async Task<ActionResult<UserDto>> Login(LoginDto login, CancellationToken ct)
        {
            var user = await authService.LoginAsync(login, ct);

            if (user is null)
            {
                return Unauthorized(new { message = "Incorrect email or password." });
            }

            SetAuthCookie(user);
            return Ok(user);
        }

      
        [Authorize]
        [HttpGet("me")]
        public async Task<ActionResult<UserDto>> Me(CancellationToken ct)
        {
            if (!int.TryParse(User.FindFirst(JwtRegisteredClaimNames.Sub)?.Value, out var id))
            {
                return Unauthorized();
            }

            var user = await users.GetByIdAsync(id, ct);
            return user is null ? Unauthorized() : Ok(UserDto.From(user));
        }

       
        [HttpPost("logout")]
        public IActionResult Logout()
        {
            Response.Cookies.Delete(JwtOptions.CookieName, CookieOptions(expires: null));
            return NoContent();
        }

        private void SetAuthCookie(UserDto user)
        {
            var (token, expiresAt) = tokenService.CreateToken(user);
            Response.Cookies.Append(JwtOptions.CookieName, token, CookieOptions(expiresAt));
        }

        private CookieOptions CookieOptions(DateTime? expires) => new()
        {
            HttpOnly = true,                 // JS can never read the token (XSS protection)
            Secure = !env.IsDevelopment(),   // HTTPS-only outside development
            SameSite = SameSiteMode.Strict,  // same-origin app, blocks CSRF
            Path = "/",
            Expires = expires
        };
    }
}
