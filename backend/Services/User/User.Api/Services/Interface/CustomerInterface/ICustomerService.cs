using User.Api.DTOs;
using User.Api.Models;

namespace User.Api.Services.Interface.CustomerInterface
{
    public interface ICustomerService
    {
        Task<RefreshTokenDto?> LoginAsync(string username, string password);
        Task<Customer?> GetUserByUsernameAsync(string username);
        string GenerateToken(string userId);
        string GenarateRefreshToken();
    }
}
