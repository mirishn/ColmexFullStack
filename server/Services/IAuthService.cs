using Colmex.Models;

namespace Colmex.Services;

public interface IAuthService
{
    Task<UserDto?> RegisterAsync(RegisterUserDto request, CancellationToken ct = default);

    /// <summary>Checks the email and password. Returns null when they don't match a user.</summary>
    Task<UserDto?> LoginAsync(LoginDto request, CancellationToken ct = default);
}
