using Microsoft.AspNetCore.Mvc;
using ProductService.Api.Services.Implement;


namespace ProductService.Api.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class BrandController : Controller
    {
        private readonly IBrandService _service;
        public BrandController(IBrandService service)
        {
            _service = service;
        }
        [HttpPost]
        public async Task<ActionResult> CreateBrand([FromBody] BrandDto dto)
        {
            var created = await _service.createBrand(dto);
            return Ok(created);
        }
        [HttpGet("{id}")]
        public async Task<ActionResult<BrandDto>> GetBrandById(int id)
        {
            var brand = await _service.getBrandById(id);
            if (brand == null)
            {
                return BadRequest();
            }
            return Ok(brand);
        }
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeleteBrand(int id)
        {
            await _service.deleteBrand(id);
            return NoContent();
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateBrand([FromBody] BrandDto dto, int id)
        {
            var updatedBrand = await _service.updateBrand(dto, id);
            return Ok(updatedBrand);
        }
        [HttpGet]
        public async Task<ActionResult> GetAllBrand()
        {
            var brand = await _service.getAllBrand();
            if(brand == null) return BadRequest();
            return Ok(brand);
        }

    }
}
