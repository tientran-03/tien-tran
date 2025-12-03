using AutoMapper;
using Microsoft.EntityFrameworkCore;
using ProductService.Api.DTOs;
using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;

namespace ProductService.Api.Repository.Implement
{
    public class CategoryRepository : ICategoryRepository
    {
        private readonly Fullstack1Context _context;
        private readonly IMapper _mapper;

        public CategoryRepository(Fullstack1Context context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<Category> CreateCategory(Category category)
        {
            _context.Categories.Add(category);
            await _context.SaveChangesAsync();
            return category;
        }

        public async Task<Category> GetCategoryById(int id)
        {
            var category = await _context.Categories.FindAsync(id);
            return category;
        }

        public async Task DeleteCategory(int id)
        {
            var category = await _context.Categories.FindAsync(id);
            if (category == null)
                throw new KeyNotFoundException();

            _context.Categories.Remove(category);
            await _context.SaveChangesAsync();
        }

        public async Task<CategoryDto> UpdateCategory(int id, CategoryDto dto)
        {
            var category = await _context.Categories.FindAsync(id);
            if (category == null)
                throw new KeyNotFoundException();

            _mapper.Map(dto, category);

            await _context.SaveChangesAsync();
            return _mapper.Map<CategoryDto>(category);
        }
        public async Task<List<CategoryDto>> GetAllCategory()
        {
            var cate = await _context.Categories.ToListAsync();
            var cateDto = cate.Select(c => new CategoryDto
            {
                CategoryId = c.CategoryId,
                CategoryName = c.CategoryName,

            }).ToList();
            return cateDto;
        }
    }
}
