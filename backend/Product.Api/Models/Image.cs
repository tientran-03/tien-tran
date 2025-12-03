using System;
using System.Collections.Generic;

namespace ProductService.Api.Models;

public partial class Image
{
    public int ImageId { get; set; }

    public string? ImageUrl { get; set; }

    public int? ProductId { get; set; }

    public virtual Product? Product { get; set; }
}
