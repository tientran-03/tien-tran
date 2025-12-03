using ProductService.Api.Models;

namespace ProductService.Api.Repository.Interface
{
    public interface IVideoRepository
    {
        Task<Video> AddVideoAsync(Video video);
    }
}
