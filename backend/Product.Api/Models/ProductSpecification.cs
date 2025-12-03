using System;
using System.Collections.Generic;

namespace ProductService.Api.Models;

public partial class ProductSpecification
{
    public int SpecId { get; set; }

    public int ProductId { get; set; }

    public string? Brand { get; set; }

    public string? Capacity { get; set; }

    public string? LiftHeight { get; set; }

    public string? MastType { get; set; }

    public string? Design { get; set; }

    public string? TravelSpeed { get; set; }

    public string? LiftSpeed { get; set; }

    public string? WorkingTime { get; set; }

    public string? Motor { get; set; }

    public string? Battery { get; set; }

    public string? Voltage { get; set; }

    public string? Power { get; set; }

    public string? ChargingTime { get; set; }

    public string? ChargingTech { get; set; }

    public string? Equipment { get; set; }

    public string? ForkSize { get; set; }

    public string? Wheel { get; set; }

    public string? Condition { get; set; }

    public string? Delivery { get; set; }

    public string? Warranty { get; set; }

    public virtual Product Product { get; set; } = null!;
}
