namespace Colmex.Models
{
    /// <summary>User data that is safe to send to the client (no password).</summary>
    public class UserDto
    {
        public int Id { get; set; }

        public required string Email { get; set; }

        public required string FullName { get; set; }

        public required string PhoneNumber { get; set; }

        public static UserDto From(User user) => new()
        {
            Id = user.Id,
            Email = user.Email,
            FullName = user.FullName,
            PhoneNumber = user.PhoneNumber
        };
    }
}
