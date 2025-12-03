using User.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using User.Api.Repository;
using StackExchange.Redis;

using User.Api.Services.Interface.Redis;
using User.Api.Services.Interface.CustomerInterface;
using User.Api.Repository.Interface.CustomerInterface;
using User.Api.Repository.Repo.CustomerRepo;
using Microsoft.Extensions.DependencyInjection;


var builder = WebApplication.CreateBuilder(args);
var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";

builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
        builder =>
        {
            builder.WithOrigins("http://localhost:5174")
                   .AllowAnyHeader()
                   .AllowAnyMethod().AllowCredentials();
             
        });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddAutoMapper(typeof(Program));
builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();
builder.Services.AddScoped<ICustomerService, CustomerService>();
builder.Services.AddScoped<IRedisTokenStore, RedisTokenStore>();
builder.Services
    .AddAuthentication("some-scheme")
    .AddJwtBearer("some-scheme", jwtOptions =>
    {
        jwtOptions.MetadataAddress = builder.Configuration["Api:MetadataAddress"]!;
        jwtOptions.Authority = builder.Configuration["Api:Authority"]!;
        jwtOptions.Audience = builder.Configuration["Api:Audience"]!;
        jwtOptions.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateIssuerSigningKey = true,
            ValidateLifetime = true,
            ValidAudiences = builder.Configuration.GetSection("Api:ValidAudiences").Get<string[]>()!,
            ValidIssuers = builder.Configuration.GetSection("Api:ValidIssuers").Get<string[]>()!
        };


        jwtOptions.MapInboundClaims = false;
    });
builder.Services.AddSingleton<IConnectionMultiplexer>(sp =>
{
    var configurationOptions = ConfigurationOptions.Parse("localhost:6379");
    configurationOptions.AbortOnConnectFail = false; 
    return ConnectionMultiplexer.Connect(configurationOptions);
});


builder.Services.AddDbContext<Fullstack1Context>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnectionStringDB")));

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();
app.UseCors(MyAllowSpecificOrigins);

app.MapControllers();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.Run();
