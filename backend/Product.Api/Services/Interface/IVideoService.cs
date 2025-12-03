using Microsoft.AspNetCore.Http;
using ProductService.Api.Models;

namespace ProductService.Api.Services.Interface
{
    public interface IVideoService
    {
        Task<string> UploadVideoAsync(IFormFile file);
        Task<Video> AddVideoAsync(string url, int productId, string? description);
    }
}
