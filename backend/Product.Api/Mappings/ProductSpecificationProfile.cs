using AutoMapper;
using ProductService.Api.DTOs;
using ProductService.Api.Models;

namespace ProductService.Api.Mappings
{
    public class ProductSpecificationProfile : Profile
    {
        public ProductSpecificationProfile()  
        {
            CreateMap<ProductSpecificationDTO, ProductSpecification>()
                .ReverseMap();
        }
    }
}
