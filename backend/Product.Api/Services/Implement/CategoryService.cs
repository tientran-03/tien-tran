using AutoMapper;
using ProductService.Api.DTOs;
using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;
using ProductService.Api.Services.Interface;

public class CategoryService : ICategoryServices
{
    private readonly ICategoryRepository _categoryRepository;
    private readonly IMapper _mapper;

    public CategoryService(ICategoryRepository categoryRepository, IMapper mapper)
    {
        _categoryRepository = categoryRepository;
        _mapper = mapper;
    }

    public async Task<CategoryDto> CreateCategoryAsync(CategoryDto dto)
    {
        var entity = _mapper.Map<Category>(dto);
        var created = await _categoryRepository.CreateCategory(entity);
        return _mapper.Map<CategoryDto>(created);
    }

    public async Task<CategoryDto> GetCategoryByIdAsync(int id)
    {
        var category = await _categoryRepository.GetCategoryById(id);
        return _mapper.Map<CategoryDto>(category);
    }

    public async Task DeleteCategoryAsync(int id)
    {
        await _categoryRepository.DeleteCategory(id);
    }

    public async Task<CategoryDto> UpdateCategoryAsync(int id, CategoryDto dto)
    {
        var updatedDto = await _categoryRepository.UpdateCategory(id, dto);
        return updatedDto;
    }
    public async Task<List<CategoryDto>> GetAllCategory()
    {
        return await _categoryRepository.GetAllCategory();
    }
}
