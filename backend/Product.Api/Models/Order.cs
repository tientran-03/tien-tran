using System;
using System.Collections.Generic;

namespace ProductService.Api.Models;

public partial class Order
{
    public int OrderId { get; set; }

    public decimal? OrderTotal { get; set; }

    public DateTime? OrderDate { get; set; }

    public int? OrderStatusId { get; set; }

    public int? PaymentId { get; set; }

    public int? CustomerId { get; set; }

    public virtual Customer? Customer { get; set; }

    public virtual ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();

    public virtual OrderStatus? OrderStatus { get; set; }

    public virtual Payment? Payment { get; set; }
}
