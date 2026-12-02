using Colmex.Models;
using Microsoft.EntityFrameworkCore;

namespace Colmex.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>(user =>
        {
            user.ToTable("Users");
            user.Property(u => u.Email).HasMaxLength(256);
            user.HasIndex(u => u.Email).IsUnique();
            user.Property(u => u.FullName).HasMaxLength(200);
            user.Property(u => u.PhoneNumber).HasMaxLength(20);
        });
    }
}
