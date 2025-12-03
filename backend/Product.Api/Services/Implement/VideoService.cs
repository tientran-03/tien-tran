using CloudinaryDotNet;
using CloudinaryDotNet.Actions;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;
using ProductService.Api.DTOs;
using ProductService.Api.Repository.Interface;
using ProductService.Api.Services.Interface;

namespace ProductService.Api.Services.Implement
{
    public class VideoService : IVideoService
    {
        private readonly IVideoRepository _videoRepo;
        private readonly Cloudinary _cloudinary;

        public VideoService(IVideoRepository videoRepo, IOptions<CloudinarySettings> config)
        {
            _videoRepo = videoRepo ?? throw new ArgumentNullException(nameof(videoRepo));

            var account = new Account(
                config.Value.CloudName,
                config.Value.ApiKey,
                config.Value.ApiSecret
            );

            _cloudinary = new Cloudinary(account);
        }

        public async Task<string> UploadVideoAsync(IFormFile file)
        {
            if (file == null || file.Length == 0)
                throw new Exception("File is empty!");

            var uploadParams = new VideoUploadParams
            {
                File = new FileDescription(file.FileName, file.OpenReadStream()),
            };

            var result = await _cloudinary.UploadAsync(uploadParams);
            return result.SecureUrl.ToString();
        }

        public async Task<ProductService.Api.Models.Video> AddVideoAsync(string url, int productId, string? description)
        {
            var video = new ProductService.Api.Models.Video
            {
                ProductId = productId,
                VideoUrl = url,
                Description = description
            };

            return await _videoRepo.AddVideoAsync(video);
        }
    }
}
