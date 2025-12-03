using Microsoft.AspNetCore.Mvc;
using ProductService.Api.DTOs;
using ProductService.Api.Services.Implement;
using ProductService.Api.Services.Interface;

namespace ProductService.Api.Controllers
{
    [Controller]
    [Route("api/[controller]")]
    public class VideoController : Controller
    {
        private readonly IVideoService _services;
        public VideoController(IVideoService services)
        {
            _services = services;
        }
        [HttpPost("upload")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UploadVideo([FromForm] UploadVideoDto request)
        {
            var url = await _services.UploadVideoAsync(request.File);
            var video = await _services.AddVideoAsync(url, request.ProductId, request.Description);

            return Ok(video);
        }



    }
}
