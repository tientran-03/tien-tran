using CloudinaryDotNet;
using CloudinaryDotNet.Actions;
using Microsoft.Extensions.Options;
using ProductService.Api.DTOs;
using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;
using ProductService.Api.Services.Interface;

namespace ProductService.Api.Services.Implement
{
    public class ImageService : IImageService
    {
        private readonly Fullstack1Context _context;
        private readonly IImageRepository _imageRepository;
        private readonly Cloudinary _cloudinary;

        public ImageService(
            Fullstack1Context context,
            IImageRepository imageRepository,
            IOptions<CloudinarySettings> config)
        {
            _context = context;
            _imageRepository = imageRepository;
            var acc = new Account(
                config.Value.CloudName,
                config.Value.ApiKey,
                config.Value.ApiSecret
            );
            _cloudinary = new Cloudinary(acc);
        }

        public async Task<string> UploadImageAsync(IFormFile file)
        {
            if (file == null || file.Length == 0)
                throw new Exception("file is error");

            var uploadParams = new ImageUploadParams
            {
                File = new FileDescription(file.FileName, file.OpenReadStream())
            };

            var uploadResult = await _cloudinary.UploadAsync(uploadParams);
            return uploadResult.SecureUrl.ToString();
        }
        public async Task<Image> AddImage(string url, int productId)
        {
            return await _imageRepository.AddImageAsync(url, productId);
        }
    }
}
