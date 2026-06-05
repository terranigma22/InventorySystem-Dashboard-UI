namespace InventorySystem.Blazor.Models;

public class AppUser
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string Role { get; set; } = "vendedor";
    public bool IsActive { get; set; } = true;
    public string AvatarInitials { get; set; } = "??";
    public string AvatarColor { get; set; } = "#0D7377";
    public string Phone { get; set; } = "";
}
