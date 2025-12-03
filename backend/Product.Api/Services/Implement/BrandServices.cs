using AutoMapper;
using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;

namespace ProductService.Api.Services.Implement
{
    public class BrandServices:IBrandService
    {
        private readonly IBrandRepository _brand;
        private readonly IMapper _mapper;
        public BrandServices(IBrandRepository brand, IMapper mapper)
        {
            _brand = brand;
            _mapper = mapper;
        }
        public async Task<BrandDto> createBrand ( BrandDto dto)
        {
            var entity = _mapper.Map<Brand>(dto);
            var created = await _brand.createBrand(entity);
            return _mapper.Map<BrandDto>(created);
        }
        public async Task<BrandDto> getBrandById ( int id)
        {
           var brand = await _brand.getBrandById(id);
            if( brand == null)
            {
                return null;
            }
            return _mapper.Map<BrandDto>(brand);
        }
         public async Task deleteBrand ( int id)
        {
            await _brand.deleteBrand(id);
        }
        public async Task<BrandDto> updateBrand( BrandDto dto, int id)
        {
            return await _brand.updateBrand(id, dto);
        }  
        public async Task<List<BrandDto>> getAllBrand()
        {
            return await _brand.getAllBrand();
        }
    }
}
