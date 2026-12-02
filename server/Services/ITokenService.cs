using Colmex.Models;

namespace Colmex.Services;

public interface ITokenService
{
    /// <summary>Creates a signed JWT for the user and returns it with its expiry time (UTC).</summary>
    (string Token, DateTime ExpiresAt) CreateToken(UserDto user);
}
