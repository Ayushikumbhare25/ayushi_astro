namespace AstroChat.Application.DTOs.Auth;

public class LoginDto
{
    public string Mobile { get; set; } = string.Empty;
    public string Otp { get; set; } = string.Empty;
}