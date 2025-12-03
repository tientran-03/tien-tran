using System.ComponentModel.DataAnnotations;

namespace ProductService.Api.DTOs
{
    public class FileUploadDto
    {
        [Required]
        public IFormFile File { get; set; }
    }
}
