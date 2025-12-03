using ProductService.Api.DTOs;
using ProductService.Api.Models;

namespace ProductService.Api.Services.Interface
{
    public interface IProductSpecificationService
    {
        Task<ProductSpecificationDTO> CreateAsync(ProductSpecificationDTO dto);
        Task<ProductSpecificationDTO> GetByIdAsync(int id);
        Task<IEnumerable<ProductSpecificationDTO>> GetByProductIdAsync(int productId);
        Task<ProductSpecificationDTO> UpdateAsync(int id, ProductSpecificationDTO dto);
        Task DeleteAsync(int id);
        Task<List<ProductSpecification>> GetAllSpec();
    }
}
