using System;
using System.Collections.Generic;

namespace ProductService.Api.Models;

public partial class Product
{
    public int ProductId { get; set; }

    public decimal? Price { get; set; }

    public int? StockQuantity { get; set; }

    public string? Description { get; set; }

    public string? ProductName { get; set; }

    public decimal? Weight { get; set; }

    public int? BrandId { get; set; }

    public int? CategoryId { get; set; }

    public int? Quantity { get; set; }

    public string? ProductCode { get; set; }

    public virtual Brand? Brand { get; set; }

    public virtual Category? Category { get; set; }

    public virtual ICollection<Image> Images { get; set; } = new List<Image>();

    public virtual ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();

    public virtual ICollection<ProductSpecification> ProductSpecifications { get; set; } = new List<ProductSpecification>();

    public virtual ICollection<Video> Videos { get; set; } = new List<Video>();
}
