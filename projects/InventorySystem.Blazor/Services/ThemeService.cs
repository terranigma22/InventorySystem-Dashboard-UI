using Microsoft.JSInterop;

namespace InventorySystem.Blazor.Services;

public class ThemeService
{
    private readonly IJSRuntime _js;
    public string CurrentTheme { get; private set; } = "light";
    public event Action<string>? ThemeChanged;

    public ThemeService(IJSRuntime js)
    {
        _js = js;
    }

    public async Task InitializeAsync()
    {
        try
        {
            var theme = await _js.InvokeAsync<string>("getTheme");
            CurrentTheme = theme;
            ThemeChanged?.Invoke(theme);
        }
        catch
        {
        }
    }

    public async Task ToggleAsync()
    {
        try
        {
            await _js.InvokeVoidAsync("toggleTheme");
            CurrentTheme = CurrentTheme == "dark" ? "light" : "dark";
            ThemeChanged?.Invoke(CurrentTheme);
        }
        catch
        {
        }
    }
}
