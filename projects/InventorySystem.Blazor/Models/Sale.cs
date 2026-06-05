namespace InventorySystem.Blazor.Models;

public class Sale
{
    public string Id { get; set; } = "";
    public DateTime Date { get; set; }
    public string Customer { get; set; } = "";
    public decimal Total { get; set; }
    public string Status { get; set; } = "pendiente";
    public int Items { get; set; }
}
