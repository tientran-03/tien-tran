using System;
using System.Collections.Generic;

namespace User.Api.Models;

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

    public virtual Brand? Brand { get; set; }

    public virtual ICollection<CartItem> CartItems { get; set; } = new List<CartItem>();

    public virtual Category? Category { get; set; }

    public virtual ICollection<Image> Images { get; set; } = new List<Image>();

    public virtual ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();

    public virtual ICollection<Wishlist> Wishlists { get; set; } = new List<Wishlist>();
}
