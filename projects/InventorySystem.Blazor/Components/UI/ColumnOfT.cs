namespace InventorySystem.Blazor.Components.UI;

public class Column<TItem>
{
    public string Header { get; set; } = "";
    public Func<TItem, object?> Render { get; set; } = _ => null;
}
