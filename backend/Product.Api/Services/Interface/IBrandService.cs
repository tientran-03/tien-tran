namespace ProductService.Api.Services.Implement
{
   public interface IBrandService
    {
        Task<BrandDto> createBrand(BrandDto dto);
        Task<BrandDto> getBrandById(int id);

        Task deleteBrand(int id);
        Task<BrandDto> updateBrand(BrandDto dto, int id);
        Task<List<BrandDto>> getAllBrand();
    }
}
