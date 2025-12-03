using System;
using System.Collections.Generic;

namespace ProductService.Api.Models;

public partial class Feedback
{
    public int FeedbackId { get; set; }

    public string? Comment { get; set; }

    public int? Rating { get; set; }

    public int? CustomerId { get; set; }

    public int? OrderItemId { get; set; }

    public virtual Customer? Customer { get; set; }

    public virtual OrderItem? OrderItem { get; set; }
}
