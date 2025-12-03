using AutoMapper;
using ProductService.Api.Models;   
using ProductService.Api.DTOs;     

namespace ProductService.Api.Mappings
{
    public class BrandProfile : Profile   
    {
        public BrandProfile()           
        {
            CreateMap<Brand, BrandDto>()  
                .ReverseMap();           
        }
    }
}
