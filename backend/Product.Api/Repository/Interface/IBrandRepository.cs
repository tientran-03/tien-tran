using ProductService.Api.Models;

namespace ProductService.Api.Repository.Interface
{
    public interface IBrandRepository
    {
        Task<Brand> createBrand(Brand brand);
        Task<Brand> getBrandById(int id);
        Task deleteBrand(int id);
        Task<BrandDto> updateBrand(int id, BrandDto dto);
        Task<List<BrandDto>> getAllBrand();
    }
}
