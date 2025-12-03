using Microsoft.EntityFrameworkCore;
using User.Api.Models;
using User.Api.Repository.Interface.CustomerInterface;

namespace User.Api.Repository.Repo.CustomerRepo
{
    public class CustomerRepository : ICustomerRepository
    {
        private readonly Fullstack1Context _context;
        public CustomerRepository(Fullstack1Context context)
        {
            _context = context;
        }

        public async Task<Customer?> GetUserByUsernameAsync(string username)
        {
            return await _context.Customers.FirstOrDefaultAsync(c => c.UserName == username);

        }

    }
}