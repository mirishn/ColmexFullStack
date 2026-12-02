namespace Colmex.Models;

public class User
{
    public int Id { get; set; }

    public required string Email { get; set; }

    public required string FullName { get; set; }

    public required string PhoneNumber { get; set; }

    /// <summary>Hashed password. Never store the plain-text password.</summary>
    public required string PasswordHash { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
