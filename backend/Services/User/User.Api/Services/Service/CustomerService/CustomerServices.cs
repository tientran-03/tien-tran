using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using User.Api.DTOs;
using User.Api.Models;
using User.Api.Repository.Interface.CustomerInterface;

namespace User.Api.Services.Interface.CustomerInterface
{
    public class CustomerService : ICustomerService
    {
        private readonly ICustomerRepository _userRepository;
        private readonly IConfiguration _config;

        public CustomerService(IConfiguration config, ICustomerRepository userRepository)
        {
            _config = config;
            _userRepository = userRepository;
        }

        public async Task<Customer?> ValidateUserAsync(string username, string password)
        {
            var user = await _userRepository.GetUserByUsernameAsync(username);
            if (user == null)
                return null;

            if (user.Password != password)
                return null;

            return user;
        }

        public async Task<RefreshTokenDto?> LoginAsync(string username, string password)
        {
            var user = await ValidateUserAsync(username, password);
            if (user == null)
                return null;

            var accessToken = GenerateToken(user.CustomerId.ToString());
            var refreshToken = GenarateRefreshToken();

            return new RefreshTokenDto
            {
                AccessToken = accessToken,
                RefreshToken = refreshToken,
                UserId = user.CustomerId.ToString()
            };
        }


        public string GenerateToken(string userId)
        {
            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, userId),
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddHours(1),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
        public string GenarateRefreshToken()
        {
            return Convert.ToBase64String(RandomNumberGenerator.GetBytes(64));
        }

        public async Task<Customer?> GetUserByUsernameAsync(string username)
        {
            var user = await _userRepository.GetUserByUsernameAsync(username);
            if (user == null)
                return null;
            return user;
        }
    }
}
