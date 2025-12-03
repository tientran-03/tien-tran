using System;
using System.Collections.Generic;

namespace ProductService.Api.Models;

public partial class OrderStatus
{
    public int OrderStatusId { get; set; }

    public string? Status { get; set; }

    public virtual ICollection<Order> Orders { get; set; } = new List<Order>();
}
