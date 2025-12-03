using ProductService.Api.DTOs;
using ProductService.Api.Models;

namespace ProductService.Api.Repository.Interface
{
    public interface ICategoryRepository
    {
        Task<Category> CreateCategory(Category category);
        Task<Category> GetCategoryById(int id);
        Task DeleteCategory(int id);
        Task<CategoryDto> UpdateCategory(int id, CategoryDto dto);
        Task<List<CategoryDto>> GetAllCategory();
    }
}
