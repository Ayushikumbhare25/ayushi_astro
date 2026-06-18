public class UpdateAstrologerDto
{
    public string DisplayName { get; set; } = "";
    public List<string> Languages { get; set; } = new();
    public string? Bio { get; set; }
    public List<string> Specializations { get; set; } = new();
    public string? Experience { get; set; }
    public decimal? ChatPrice { get; set; }
    public decimal? VoicePrice { get; set; }
    public decimal? VideoPrice { get; set; }
    public string? ProfilePhoto { get; set; }
}