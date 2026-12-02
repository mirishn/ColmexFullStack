using System.ComponentModel.DataAnnotations;

namespace Colmex.Models
{
    public class RegisterUserDto
    {
        [Required, EmailAddress, MaxLength(256)]
        public required string Email { get; set; }

        [Required, MinLength(2), MaxLength(200)]
        public required string FullName { get; set; }

        [Required, RegularExpression(@"^\+?[0-9\s-]{7,15}$")]
        public required string PhoneNumber { get; set; }

        /// <summary>Plain-text password from the client. It is hashed before saving and never stored.</summary>
        [Required, MinLength(8)]
        public required string Password { get; set; }
    }
}
