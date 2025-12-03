
namespace User.Api.DTOs
{
    public class CustomerDTO
    {
        public int CustomerId { get; set; }

        public string? UserName { get; set; }

        public string? Password { get; set; }

        public string? FullName { get; set; }

        public string? Email { get; set; }

        public int? PhoneNumber { get; set; }

        public int? RoleId { get; set; }
    }
}