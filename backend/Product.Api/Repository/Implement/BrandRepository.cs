
using AutoMapper;
using Microsoft.EntityFrameworkCore;
using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;

namespace ProductService.Api.Repository.Implement
{
    public class BrandRepository : IBrandRepository
    {
        private readonly Fullstack1Context _context;
        private readonly IMapper _mapper;

        public BrandRepository(Fullstack1Context context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }
        public async Task<Brand> createBrand(Brand brand)
        {
            _context.Brands.Add(brand);
            await _context.SaveChangesAsync();
            return brand;
        }
        public async Task<Brand> getBrandById(int id)
        {
            var brand = await _context.Brands.FindAsync(id);
            return brand;
        }
        public async Task deleteBrand(int id)
        {
            var brand = await _context.Brands.FindAsync(id);
            if (brand == null)
            {
                throw new KeyNotFoundException();
            }
            _context.Remove(brand);
            await _context.SaveChangesAsync();
        }
        public async Task<BrandDto> updateBrand(int id, BrandDto dto)
        {
            var brand = await _context.Brands.FindAsync(id);
            if (brand == null) throw new KeyNotFoundException();
            _mapper.Map(dto, brand);
            await _context.SaveChangesAsync();
            return _mapper.Map<BrandDto>(brand);
        }
        public async Task<List<BrandDto>> getAllBrand()
        {
            var brand = await _context.Brands.ToListAsync();
            var brandDto = brand.Select( b => new BrandDto
            {
                Id = b.BrandId,
                BrandName = b.BrandName,
            }).ToList();
            return brandDto;

        }
    }
    }

