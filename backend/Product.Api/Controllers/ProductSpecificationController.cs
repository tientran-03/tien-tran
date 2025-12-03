using Microsoft.AspNetCore.Mvc;
using ProductService.Api.DTOs;
using ProductService.Api.Services.Interface;

namespace ProductService.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductSpecificationController : Controller
    {
        private readonly IProductSpecificationService _service;

        public ProductSpecificationController(IProductSpecificationService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<ActionResult<ProductSpecificationDTO>> Create([FromBody] ProductSpecificationDTO dto)
        {
            var created = await _service.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = created.SpecId }, created);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ProductSpecificationDTO>> GetById(int id)
        {
            var spec = await _service.GetByIdAsync(id);
            if (spec == null) return NotFound();
            return Ok(spec);
        }

        [HttpGet("product/{productId}")]
        public async Task<ActionResult<IEnumerable<ProductSpecificationDTO>>> GetByProductId(int productId)
        {
            var specs = await _service.GetByProductIdAsync(productId);
            return Ok(specs);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<ProductSpecificationDTO>> Update(int id, [FromBody] ProductSpecificationDTO dto)
        {
            var updated = await _service.UpdateAsync(id, dto);
            return Ok(updated);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteAsync(id);
            return NoContent();
        }
        [HttpGet]
        public async Task<ActionResult> GetAllSpec()
        {
            var spec = _service.GetAllSpec();
            if(spec == null) return NotFound(); 
            return Ok(spec);
        }
    }
}
