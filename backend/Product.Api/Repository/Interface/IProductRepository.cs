using ProductService.Api.DTOs;
using ProductService.Api.Models;

namespace ProductService.Api.Repository.Interface
{
    public interface IProductRepository
    {
        Task<PagedResult<ProductDTO>> GetAllProductPage(int page, int pageSize);
        Task<ProductDTO> getProductById(int id);
        Task<ProductDTO> CreateProduct(ProductDTO dto);
    }
}
