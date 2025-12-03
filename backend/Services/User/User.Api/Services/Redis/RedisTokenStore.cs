using StackExchange.Redis;
using System;
using System.Threading.Tasks;
using User.Api.Services.Interface.Redis;


public class RedisTokenStore : IRedisTokenStore
{
    private readonly IDatabase _db;

    public RedisTokenStore(IConnectionMultiplexer redis)
    {
        _db = redis.GetDatabase();
    }

    public async Task SaveRefreshTokenAsync(string userId, string refreshToken)
    {
        var userKey = $"refreshToken:{userId}";
        var tokenKey = $"refreshTokenReverse:{refreshToken}";
        var oldToken = await _db.StringGetAsync(userKey);
        if (!oldToken.IsNullOrEmpty)
        {
            await _db.KeyDeleteAsync($"refreshTokenReverse:{oldToken}");
        }
        await _db.StringSetAsync(userKey, refreshToken, TimeSpan.FromDays(3));
        await _db.StringSetAsync(tokenKey, userId, TimeSpan.FromDays(3));
    }

    public async Task<string> GetRefreshTokenAsync(string userId)
    {
        return await _db.StringGetAsync($"refreshToken:{userId}");
    }

    public async Task<string?> FindUserIdByRefreshTokenAsync(string refreshToken)
    {
        var userId = await _db.StringGetAsync($"refreshTokenReverse:{refreshToken}");
        return userId.IsNullOrEmpty ? null : userId.ToString();
    }
}
