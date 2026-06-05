using InventorySystem.Blazor.Models;

namespace InventorySystem.Blazor.Services;

public class MockDataService
{
    public List<Product> Products { get; } = new()
    {
        new() { Id = 1, Name = "Laptop Pro 15", SKU = "LAP-001", Category = "Electrónica", Price = 24999.99m, Stock = 12, MinStock = 3, Image = "laptop" },
        new() { Id = 2, Name = "Monitor 27\" 4K", SKU = "MON-001", Category = "Electrónica", Price = 8999.99m, Stock = 8, MinStock = 2, Image = "monitor" },
        new() { Id = 3, Name = "Teclado Mecánico RGB", SKU = "TEC-001", Category = "Accesorios", Price = 1299.99m, Stock = 25, MinStock = 5, Image = "keyboard" },
        new() { Id = 4, Name = "Mouse Inalámbrico", SKU = "MOU-001", Category = "Accesorios", Price = 849.99m, Stock = 30, MinStock = 5, Image = "mouse" },
        new() { Id = 5, Name = "Audífonos Bluetooth", SKU = "AUD-001", Category = "Audio", Price = 2199.99m, Stock = 0, MinStock = 3, Image = "headphones" },
        new() { Id = 6, Name = "Webcam HD 1080p", SKU = "WEB-001", Category = "Electrónica", Price = 1599.99m, Stock = 3, MinStock = 4, Image = "videocam" },
        new() { Id = 7, Name = "Hub USB-C 7 en 1", SKU = "HUB-001", Category = "Accesorios", Price = 799.99m, Stock = 18, MinStock = 5, Image = "usb" },
        new() { Id = 8, Name = "Silla Ergonómica", SKU = "SIL-001", Category = "Oficina", Price = 8499.99m, Stock = 5, MinStock = 2, Image = "chair" },
    };

    public List<Sale> Sales { get; } = new()
    {
        new() { Id = "V-001", Date = DateTime.Now.AddDays(-1), Customer = "María García", Total = 26349.97m, Status = "completado", Items = 3 },
        new() { Id = "V-002", Date = DateTime.Now.AddDays(-2), Customer = "Juan Pérez", Total = 1299.99m, Status = "completado", Items = 1 },
        new() { Id = "V-003", Date = DateTime.Now.AddDays(-2), Customer = "Ana López", Total = 3049.98m, Status = "pendiente", Items = 2 },
        new() { Id = "V-004", Date = DateTime.Now.AddDays(-3), Customer = "Carlos Ruiz", Total = 8499.99m, Status = "completado", Items = 1 },
        new() { Id = "V-005", Date = DateTime.Now.AddDays(-4), Customer = "Laura Martínez", Total = 1599.99m, Status = "cancelado", Items = 1 },
        new() { Id = "V-006", Date = DateTime.Now.AddDays(-5), Customer = "Roberto Sánchez", Total = 11099.97m, Status = "completado", Items = 4 },
        new() { Id = "V-007", Date = DateTime.Now.AddDays(-7), Customer = "Sofía Hernández", Total = 2199.99m, Status = "completado", Items = 1 },
        new() { Id = "V-008", Date = DateTime.Now.AddDays(-8), Customer = "Diego Ramírez", Total = 8999.99m, Status = "pendiente", Items = 2 },
    };

    public List<AppUser> Users { get; } = new()
    {
        new() { Id = 1, Name = "Alexis Amaro", Email = "alexis@inventario.com", Role = "admin", IsActive = true, AvatarInitials = "AA", AvatarColor = "#0D7377", Phone = "+52 555 123 4567" },
        new() { Id = 2, Name = "María García", Email = "maria@inventario.com", Role = "vendedor", IsActive = true, AvatarInitials = "MG", AvatarColor = "#059669", Phone = "+52 555 123 4568" },
        new() { Id = 3, Name = "Carlos Ruiz", Email = "carlos@inventario.com", Role = "vendedor", IsActive = true, AvatarInitials = "CR", AvatarColor = "#D97706", Phone = "+52 555 123 4569" },
        new() { Id = 4, Name = "Ana López", Email = "ana@inventario.com", Role = "admin", IsActive = true, AvatarInitials = "AL", AvatarColor = "#6366F1", Phone = "+52 555 123 4570" },
        new() { Id = 5, Name = "Roberto Sánchez", Email = "roberto@inventario.com", Role = "vendedor", IsActive = false, AvatarInitials = "RS", AvatarColor = "#DC2626", Phone = "+52 555 123 4571" },
    };

    public List<Category> Categories { get; } = new()
    {
        new() { Id = 1, Name = "Electrónica", Count = 4, Icon = "laptop", Color = "#0D7377" },
        new() { Id = 2, Name = "Accesorios", Count = 3, Icon = "mouse", Color = "#059669" },
        new() { Id = 3, Name = "Audio", Count = 1, Icon = "headphones", Color = "#D97706" },
        new() { Id = 4, Name = "Oficina", Count = 1, Icon = "business", Color = "#6366F1" },
    };
}
