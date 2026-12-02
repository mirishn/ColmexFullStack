using System.ComponentModel.DataAnnotations;

namespace Colmex.Models
{
    public class LoginDto
    {
        [Required, EmailAddress]
        public required string Email { get; set; }

        [Required]
        public required string Password { get; set; }
    }
}
