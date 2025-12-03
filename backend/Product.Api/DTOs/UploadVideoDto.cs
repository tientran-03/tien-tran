namespace ProductService.Api.DTOs
{
    public class UploadVideoDto
    {
        public IFormFile File { get; set; }
        public int ProductId { get; set; }
        public string? Description { get; set; }
    }

}
