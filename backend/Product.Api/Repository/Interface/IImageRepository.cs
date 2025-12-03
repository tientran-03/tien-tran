using ProductService.Api.Models;

namespace ProductService.Api.Repository.Interface
{
    public interface IImageRepository
    {
        Task<Image> AddImageAsync(string imageUrl, int? productId);
    }
}
