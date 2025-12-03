namespace ProductService.Api.DTOs
{
    public class ProductDTO
    {
        public int ProductId { get; set; }
        public string? ProductName { get; set; }
        public decimal? Price { get; set; }
        public string? Description { get; set; }     
        public int StockQuantity { get; set; }        
        public decimal? Weight { get; set; }        
        public int BrandId { get; set; }
        public int CategoryId { get; set; }
        public List<string>? ImageUrls { get; set; }
        public List<string> VideoUrl { get; set; }      
        public string ProductCode { get; set; }
        public ProductSpecificationDTO? Specification { get; set; }
    }
}
