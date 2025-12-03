using ProductService.Api.Models;

namespace ProductService.Api.Repository.Interface
{
    public interface IProductSpecificationRepository
    {
        Task<ProductSpecification> CreateAsync(ProductSpecification spec);
        Task<ProductSpecification> GetByIdAsync(int id);
        Task<IEnumerable<ProductSpecification>> GetByProductIdAsync(int productId);
        Task<ProductSpecification> UpdateAsync(int id, ProductSpecification spec);
        Task DeleteAsync(int id);
        Task<List<ProductSpecification>> GetAllProductSpe();
    }
}
