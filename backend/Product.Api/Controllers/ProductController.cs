using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using ProductService.Api.DTOs;
using ProductService.Api.Services.Interface;



namespace User.Api.Controllers.Product
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductController : Controller
    {
        private readonly IProductService _product;
        public ProductController(IProductService product)
        {
            _product = product;
        }
        [HttpGet("product-detail")]
        public async Task<ActionResult> ProductDetail(int pageIndex = 1 , int pageSize = 10)
        {
            var product = await _product.getAllProduct(pageIndex, pageSize);
            if( product == null)
            {
                return NotFound();
            }
            return Ok(product);
        }
        [HttpGet("{Id}")]
        public async Task<ActionResult<ProductDTO>> GetProductById( int Id)
        {
            var product = await _product.getProductByID(Id);
            if( product == null)
            {
                return NotFound();
            }
            return Ok(product);
        }
        [HttpPost]
        public async Task<ActionResult<ProductDTO>> CreateProduct([FromBody] ProductDTO dto)
        {
            var created = await _product.createProduct(dto);
            return CreatedAtAction(nameof(GetProductById), new { id = created.ProductId }, created);
        
    }
    };
}
