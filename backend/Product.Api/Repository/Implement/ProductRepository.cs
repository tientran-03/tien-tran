using AutoMapper;
using AutoMapper.QueryableExtensions;
using Microsoft.EntityFrameworkCore;
using ProductService.Api.DTOs;
using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;

public class ProductRepository : IProductRepository
{
    private readonly Fullstack1Context _context;
    private readonly IMapper _mapper;

    public ProductRepository(Fullstack1Context context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    public async Task<PagedResult<ProductDTO>> GetAllProductPage(int page, int pageSize)
    {
        page = page <= 0 ? 1 : page;
        pageSize = pageSize <= 0 ? 10 : pageSize;

        var totalItem = await _context.Products.AsNoTracking().CountAsync();

        var items = await _context.Products
            .AsNoTracking()
            .OrderBy(p => p.ProductId)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ProjectTo<ProductDTO>(_mapper.ConfigurationProvider)
            .ToListAsync();

        return new PagedResult<ProductDTO>
        {
            items = items,
            TotalIterm = totalItem,
            TotalPage = (int)Math.Ceiling((double)totalItem / pageSize),
            PageSize = pageSize,
            CurrentPage = page
        };
    }

    public async Task<ProductDTO> getProductById(int id)
    {
        var product = await _context.Products
            .Where(p => p.ProductId == id)
            .ProjectTo<ProductDTO>(_mapper.ConfigurationProvider)
            .FirstOrDefaultAsync();

        return product;
    }

    public async Task<ProductDTO> CreateProduct(ProductDTO dto)
    {
        var productEntity = _mapper.Map<Product>(dto);      
        var entry = _context.Products.Add(productEntity);  

        await _context.SaveChangesAsync();                  

        var resultDto = _mapper.Map<ProductDTO>(entry.Entity); 
        return resultDto;
    }



}
