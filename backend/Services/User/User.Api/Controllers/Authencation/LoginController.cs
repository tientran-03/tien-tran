using Azure.Core;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using User.Api.DTOs;
using User.Api.Services.Interface.CustomerInterface;
using User.Api.Services.Interface.Redis;


namespace User.Api.Controllers.Authencation
{
    [ApiController]
    [Route("api/[controller]")]
    public class LoginController : ControllerBase
    {
        private readonly ICustomerService _customerService;
        private readonly IRedisTokenStore _redisTokenStore;
        public LoginController(ICustomerService customerService, IRedisTokenStore redisTokenStore)
        {
            _customerService = customerService;
            _redisTokenStore = redisTokenStore;
        }

        [HttpPost("login")]
        public async Task<ActionResult> Login([FromBody] LoginDto dto)
        {
            var token = await _customerService.LoginAsync(dto.username, dto.password);

            if (token == null)
                return Unauthorized();

            await _redisTokenStore.SaveRefreshTokenAsync(token.UserId, token.RefreshToken);

            var accessCookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Strict,
                Expires = DateTimeOffset.UtcNow.AddMinutes(1)
            };

            var refreshCookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Strict,
                Expires = DateTimeOffset.UtcNow.AddDays(7)
            };

            Response.Cookies.Append("accessToken", token.AccessToken, accessCookieOptions);
            Response.Cookies.Append("refreshToken", token.RefreshToken, refreshCookieOptions);

            return Ok();
        }

        [HttpPost("refresh-token")]
        public async Task<ActionResult> RefreshToken()
        {
            var refreshToken = Request.Cookies["refreshToken"];
            if (string.IsNullOrEmpty(refreshToken))
                return BadRequest("Missing refresh token");
            var userId = await _redisTokenStore.FindUserIdByRefreshTokenAsync(refreshToken);

            if (string.IsNullOrEmpty(userId))
                return BadRequest("Invalid refresh token");
            var storedToken = await _redisTokenStore.GetRefreshTokenAsync(userId);
            if (storedToken != refreshToken)
                return BadRequest("Token mismatch");
            var newAccessToken = _customerService.GenerateToken(userId);
            var newRefreshToken = _customerService.GenarateRefreshToken();

            await _redisTokenStore.SaveRefreshTokenAsync(userId, newRefreshToken);

            var accessCookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Strict,
                Expires = DateTimeOffset.UtcNow.AddMinutes(15)
            };

            var refreshCookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Strict,
                Expires = DateTimeOffset.UtcNow.AddDays(7)
            };

            Response.Cookies.Append("accessToken", newAccessToken, accessCookieOptions);
            Response.Cookies.Append("refreshToken", newRefreshToken, refreshCookieOptions);

            return Ok();
        }


    }
}