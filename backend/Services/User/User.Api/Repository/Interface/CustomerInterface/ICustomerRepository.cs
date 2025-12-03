using User.Api.Models;

namespace User.Api.Repository.Interface.CustomerInterface
{
    public interface ICustomerRepository
    {
        Task<Customer?> GetUserByUsernameAsync(string username);
    }
}