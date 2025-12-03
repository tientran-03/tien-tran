using System;
using System.Collections.Generic;

namespace ProductService.Api.Models;

public partial class Video
{
    public int VideoId { get; set; }

    public int ProductId { get; set; }

    public string VideoUrl { get; set; } = null!;

    public string? Description { get; set; }

    public virtual Product Product { get; set; } = null!;
}
