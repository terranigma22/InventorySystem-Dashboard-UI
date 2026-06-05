namespace InventorySystem.Blazor.Models;

public class CartItem
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Image { get; set; } = "inventory_2";
    public decimal Price { get; set; }
    public int Qty { get; set; } = 1;
    public decimal Total => Price * Qty;
}
