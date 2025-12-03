using ProductService.Api.DTOs;

namespace ProductService.Api.Services.Interface
{
    public interface IProductService
    {
        Task<PagedResult<ProductDTO>> getAllProduct(int page, int pageSize);
        Task<ProductDTO> getProductByID(int id);
        Task<ProductDTO> createProduct(ProductDTO dto);
    }
}
