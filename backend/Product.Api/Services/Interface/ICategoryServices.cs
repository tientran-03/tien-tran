using ProductService.Api.DTOs;

namespace ProductService.Api.Services.Interface
{
    public interface ICategoryServices
    {
        Task<CategoryDto> CreateCategoryAsync(CategoryDto dto);
        Task<CategoryDto> GetCategoryByIdAsync(int id);
        Task DeleteCategoryAsync(int id);
        Task<CategoryDto> UpdateCategoryAsync(int id, CategoryDto dto);
        Task<List<CategoryDto>> GetAllCategory();
    }
}
