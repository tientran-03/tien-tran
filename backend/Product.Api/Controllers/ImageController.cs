using Microsoft.AspNetCore.Mvc;
using ProductService.Api.Services.Implement;
using ProductService.Api.Services.Interface;

namespace ProductService.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ImageController : Controller
    {
        private readonly IImageService _service;
        public ImageController(IImageService service)
        {
            _service = service;
        }
        [HttpPost("upload")]
        public async Task<IActionResult> Upload(IFormFile file, int productId)
        {
            var url = await _service.UploadImageAsync(file);
            var image = await _service.AddImage(url, productId);

            return Ok(new { Message = "Success", Data = image });
        }
    }
}
