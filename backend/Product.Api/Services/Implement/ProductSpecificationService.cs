using AutoMapper;
using ProductService.Api.DTOs;
using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;
using ProductService.Api.Services.Interface;

namespace ProductService.Api.Services.Implement
{
    public class ProductSpecificationService : IProductSpecificationService
    {
        private readonly IProductSpecificationRepository _repo;
        private readonly IMapper _mapper;

        public ProductSpecificationService(IProductSpecificationRepository repo, IMapper mapper)
        {
            _repo = repo;
            _mapper = mapper;
        }

        public async Task<ProductSpecificationDTO> CreateAsync(ProductSpecificationDTO dto)
        {
            var entity = _mapper.Map<ProductSpecification>(dto);
            var created = await _repo.CreateAsync(entity);
            return _mapper.Map<ProductSpecificationDTO>(created);
        }

        public async Task<ProductSpecificationDTO> GetByIdAsync(int id)
        {
            var entity = await _repo.GetByIdAsync(id);
            return _mapper.Map<ProductSpecificationDTO>(entity);
        }

        public async Task<IEnumerable<ProductSpecificationDTO>> GetByProductIdAsync(int productId)
        {
            var list = await _repo.GetByProductIdAsync(productId);
            return _mapper.Map<IEnumerable<ProductSpecificationDTO>>(list);
        }

        public async Task<ProductSpecificationDTO> UpdateAsync(int id, ProductSpecificationDTO dto)
        {
            var entity = _mapper.Map<ProductSpecification>(dto);
            var updated = await _repo.UpdateAsync(id, entity);
            return _mapper.Map<ProductSpecificationDTO>(updated);
        }

        public async Task DeleteAsync(int id)
        {
            await _repo.DeleteAsync(id);
        }
        public async Task<List<ProductSpecification>> GetAllSpec()
        {
            return await _repo.GetAllProductSpe();
        }
    }
}
