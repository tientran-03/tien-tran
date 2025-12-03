using AutoMapper;
using User.Api.Models;
using User.Api.DTOs;

namespace User.Api.Mappings
{
    public class CustomerMapper : Profile
    {
        public CustomerMapper()
        {
            CreateMap<Customer, CustomerDTO>();
            CreateMap<CustomerDTO, Customer>();
        }
    }
}
