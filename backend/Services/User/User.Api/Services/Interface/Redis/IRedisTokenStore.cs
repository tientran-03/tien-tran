namespace User.Api.Services.Interface.Redis
{
    public interface IRedisTokenStore
    {
        Task SaveRefreshTokenAsync(string userId, string refreshToken);
        Task<string> GetRefreshTokenAsync(string userId);
        Task<string?> FindUserIdByRefreshTokenAsync(string refreshToken);
    }
}
