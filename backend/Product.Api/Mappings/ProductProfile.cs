using AutoMapper;
using ProductService.Api.DTOs;
using ProductService.Api.Models;

public class ProductProfile : Profile
{
    public ProductProfile()
    {
     CreateMap<ProductDTO, Product>()
     .ForMember(dest => dest.Images, opt => opt.Ignore())
     .ForMember(dest => dest.Videos, opt => opt.Ignore())
     .ForMember(dest => dest.ProductSpecifications,
         opt => opt.MapFrom(src =>
             src.Specification != null
                 ? new List<ProductSpecification> {
                    new ProductSpecification {
                        Brand = src.Specification.Brand,
                        Capacity = src.Specification.Capacity,
                        LiftHeight = src.Specification.LiftHeight,
                        MastType = src.Specification.MastType,
                        Design = src.Specification.Design,
                        TravelSpeed = src.Specification.TravelSpeed,
                        LiftSpeed = src.Specification.LiftSpeed,
                        WorkingTime = src.Specification.WorkingTime,
                        Motor = src.Specification.Motor,
                        Battery = src.Specification.Battery,
                        Voltage = src.Specification.Voltage,
                        Power = src.Specification.Power,
                        ChargingTime = src.Specification.ChargingTime,
                        ChargingTech = src.Specification.ChargingTech,
                        Equipment = src.Specification.Equipment,
                        ForkSize = src.Specification.ForkSize,
                        Wheel = src.Specification.Wheel,
                        Condition = src.Specification.Condition,
                        Delivery = src.Specification.Delivery,
                        Warranty = src.Specification.Warranty
                    }
                 }
                 : new List<ProductSpecification>()));
     CreateMap<Product, ProductDTO>()
                  .ForMember(dest => dest.ImageUrls,
                      opt => opt.MapFrom(src => src.Images.Select(i => i.ImageUrl)))
                  .ForMember(dest => dest.VideoUrl,
                      opt => opt.MapFrom(src => src.Videos.Select(v => v.VideoUrl)))
                  .ForMember(dest => dest.Specification,
                      opt => opt.MapFrom(src => src.ProductSpecifications.FirstOrDefault()));

    }
}
