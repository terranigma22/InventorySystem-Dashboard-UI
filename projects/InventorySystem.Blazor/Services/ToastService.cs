namespace InventorySystem.Blazor.Services;

public class ToastService
{
    public event Action<string, string>? OnShow;

    public void Show(string message, string type = "info")
    {
        OnShow?.Invoke(message, type);
    }
}
