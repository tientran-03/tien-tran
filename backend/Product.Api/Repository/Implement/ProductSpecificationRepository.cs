using AutoMapper;
using Microsoft.EntityFrameworkCore;
using ProductService.Api.DTOs;
using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;

namespace ProductService.Api.Repository.Implement
{
    public class ProductSpecificationRepository: IProductSpecificationRepository
    {
        private readonly Fullstack1Context _context;
        private readonly IMapper _mapper;

        public ProductSpecificationRepository(Fullstack1Context context,IMapper mapper)
        {
            _context = context;
            _mapper = mapper;   
        }

        public async Task<ProductSpecification> CreateAsync(ProductSpecification spec)
        {
            _context.ProductSpecifications.Add(spec);
            await _context.SaveChangesAsync();
            return spec;
        }

        public async Task<ProductSpecification> GetByIdAsync(int id)
        {
            return await _context.ProductSpecifications.FindAsync(id);
        }

        public async Task<IEnumerable<ProductSpecification>> GetByProductIdAsync(int productId)
        {
            return await _context.ProductSpecifications
                                 .Where(x => x.ProductId == productId)
                                 .ToListAsync();
        }

        public async Task<ProductSpecification> UpdateAsync(int id, ProductSpecification spec)
        {
            var entity = await _context.ProductSpecifications.FindAsync(id);
            if (entity == null) throw new KeyNotFoundException();
            _context.Entry(entity).CurrentValues.SetValues(spec);
            _context.Entry(entity).Property(x => x.SpecId).IsModified = false;

            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task DeleteAsync(int id)
        {
            var entity = await _context.ProductSpecifications.FindAsync(id);
            if (entity == null) throw new KeyNotFoundException();
            _context.ProductSpecifications.Remove(entity);
            await _context.SaveChangesAsync();
        }
        public async Task<List<ProductSpecification>> GetAllProductSpe()
        {
            var specs = await _context.ProductSpecifications.ToListAsync();
            return _mapper.Map<List<ProductSpecification>>(specs);
        }

    }
}
