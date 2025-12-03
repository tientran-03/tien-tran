using AutoMapper;
using ProductService.Api.DTOs;
using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;
using ProductService.Api.Services.Interface;

namespace ProductService.Api.Services.Implement
{
    public class ProductServices : IProductService
    {
        private readonly IProductRepository _product;
        private readonly IMapper _mapper;
        public ProductServices(IProductRepository product, IMapper mapper)
        {
            _product = product;
            _mapper = mapper;
        }
        public async Task<PagedResult<ProductDTO>> getAllProduct(int page, int pageSize)
        {
            return await _product.GetAllProductPage(page, pageSize);
        }
        public async Task<ProductDTO> getProductByID(int id)
        {
            return await _product.getProductById(id);
        }
        public async Task<ProductDTO> createProduct(ProductDTO dto)
        {
            var created = await _product.CreateProduct(dto);

            return _mapper.Map<ProductDTO>(created);
        }

    }
}
