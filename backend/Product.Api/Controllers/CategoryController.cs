using Microsoft.AspNetCore.Mvc;
using ProductService.Api.DTOs;
using ProductService.Api.Services.Interface;

[ApiController]
[Route("api/[controller]")]
public class CategoryController : Controller
{
    private readonly ICategoryServices _service;

    public CategoryController(ICategoryServices service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<ActionResult<CategoryDto>> CreateCategory([FromBody] CategoryDto dto)
    {
        var created = await _service.CreateCategoryAsync(dto);
        return CreatedAtAction(nameof(GetCategoryById), new { id = created.CategoryId }, created);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CategoryDto>> GetCategoryById(int id)
    {
        var category = await _service.GetCategoryByIdAsync(id);
        if (category == null) return NotFound();
        return Ok(category);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<CategoryDto>> UpdateCategory(int id, [FromBody] CategoryDto dto)
    {
        var updated = await _service.UpdateCategoryAsync(id, dto);
        return Ok(updated);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteCategory(int id)
    {
        await _service.DeleteCategoryAsync(id);
        return NoContent();
    }
    [HttpGet]
    public async Task<ActionResult> GetAllCategory()
    {
        var cate = await _service.GetAllCategory();
        if( cate == null ) return NotFound();
        return Ok(cate);
    }
}
