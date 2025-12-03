using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;

namespace ProductService.Api.Repository.Implement
{
    public class ImageRepository : IImageRepository
    {
        private readonly Fullstack1Context _context;
        public ImageRepository(Fullstack1Context context)
        {
            _context = context;
        }
        public async Task<Image> AddImageAsync(string imageUrl, int? productId)
        {
            var image = new Image
            {
                ImageUrl = imageUrl,
                ProductId = productId
            };

            _context.Images.Add(image);
            await _context.SaveChangesAsync();

            return image;
        }
    }
}
