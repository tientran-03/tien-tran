using ProductService.Api.Models;

namespace ProductService.Api.Services.Interface
{
    public interface IImageService
    {
        Task<Image> AddImage(string url, int productid);
        Task<string> UploadImageAsync(IFormFile file);
    }
}
