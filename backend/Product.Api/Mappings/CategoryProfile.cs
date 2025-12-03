using AutoMapper;
using ProductService.Api.DTOs;
using ProductService.Api.Models;

namespace ProductService.Api.Mappings
{
    public class CategoryProfile: Profile
    {
        public CategoryProfile()
        {
            CreateMap<CategoryDto, Category>(); 
            CreateMap<Category, CategoryDto>(); 
        }
    }
}
