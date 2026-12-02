using Colmex.Models;
using Colmex.Repositories;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Colmex.Services;

public class AuthService(IUserRepository users, IPasswordHasher<User> passwordHasher) : IAuthService
{
    public async Task<UserDto?> RegisterAsync(RegisterUserDto request, CancellationToken ct = default)
    {
        var email = request.Email.Trim().ToLowerInvariant();

        //email already exists
        if (await users.EmailExistsAsync(email, ct))
        {
            return null;
        }

        var user = new User
        {
            Email = email,
            FullName = request.FullName.Trim(),
            PhoneNumber = request.PhoneNumber.Trim(),
            PasswordHash = string.Empty
        };
        user.PasswordHash = passwordHasher.HashPassword(user, request.Password);

        try
        {
            await users.AddAsync(user, ct);
        }
        catch (DbUpdateException)
        {
            // Another request may have registered the same email at the same moment.
            if (await users.EmailExistsAsync(email, ct))
            {
                return null;
            }
            throw;
        }

        return UserDto.From(user);
    }

    public async Task<UserDto?> LoginAsync(LoginDto request, CancellationToken ct = default)
    {
        var email = request.Email.Trim().ToLowerInvariant();

        var user = await users.GetByEmailAsync(email, ct);
        if (user is null)
        {
            return null;
        }

        var result = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        return result == PasswordVerificationResult.Failed ? null : UserDto.From(user);
    }

   
}
