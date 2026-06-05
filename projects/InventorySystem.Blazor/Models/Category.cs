namespace InventorySystem.Blazor.Models;

public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Count { get; set; }
    public string Icon { get; set; } = "category";
    public string Color { get; set; } = "#0D7377";
}
