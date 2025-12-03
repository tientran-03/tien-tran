using System;
using System.Collections.Generic;

namespace ProductService.Api.Models;

public partial class OrderItem
{
    public int OrderItemId { get; set; }

    public decimal? Price { get; set; }

    public int? Quantity { get; set; }

    public int? OrderId { get; set; }

    public int? ProductId { get; set; }

    public virtual ICollection<Feedback> Feedbacks { get; set; } = new List<Feedback>();

    public virtual Order? Order { get; set; }

    public virtual Product? Product { get; set; }
}
