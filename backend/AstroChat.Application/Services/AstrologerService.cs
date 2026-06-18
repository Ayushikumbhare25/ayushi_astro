using AstroChat.Application.DTOs.Astrologer;
using AstroChat.Application.Interfaces;
using AstroChat.Domain.Enums;
using AstroChat.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace AstroChat.Application.Services;

public class AstrologerService : IAstrologerService
{
    private readonly AppDbContext _db;

    public AstrologerService(AppDbContext db)
    {
        _db = db;
    }

    // ✅ GET ALL
    public async Task<List<AstrologerDto>> GetAllAstrologersAsync()
    {
        var astrologers = await _db.Astrologers
            .Include(a => a.User)
            .AsNoTracking()
            .ToListAsync();

        return astrologers.Select(MapToDto).ToList();
    }

    // ✅ GET BY ID
    public async Task<AstrologerDto?> GetByIdAsync(Guid id)
    {
        var astrologer = await _db.Astrologers
            .Include(a => a.User)
            .FirstOrDefaultAsync(a => a.Id == id);

        return astrologer is null ? null : MapToDto(astrologer);
    }

    public async Task<AstrologerDto?> GetByUserIdAsync(Guid userId)
    {
        var astrologer = await _db.Astrologers
            .Include(a => a.User)
            .FirstOrDefaultAsync(a => a.UserId == userId);

        return astrologer is null ? null : MapToDto(astrologer);
    }

    // ✅ UPDATE STATUS
    public async Task UpdateStatusAsync(Guid astrologerId, string status)
    {
        var astrologer = await _db.Astrologers.FindAsync(astrologerId)
            ?? throw new KeyNotFoundException("Astrologer not found.");

        if (!Enum.TryParse<AstrologerStatus>(status, true, out var parsedStatus))
            throw new ArgumentException($"Invalid status: {status}");

        astrologer.Status = parsedStatus;
        astrologer.StatusUpdatedAt = DateTime.UtcNow;

        await _db.SaveChangesAsync();
    }

    // ✅ FIND BEST AVAILABLE
    public async Task<AstrologerDto?> FindBestAvailableAsync(
        string countryCode, Guid? excludeId = null)
    {
        var candidates = await _db.Astrologers
            .Include(a => a.User)
            .Where(a =>
                a.Status == AstrologerStatus.Online &&
                a.ActiveChatCount < a.MaxConcurrentChats &&
                (excludeId == null || a.Id != excludeId))
            .ToListAsync();

        if (!candidates.Any()) return null;

        var best = candidates
            .Select(a => new
            {
                Astrologer = a,
                Score =
                    (a.SupportedCountries.Contains(countryCode) ? 30 : 0) +
                    (20 - (a.ActiveChatCount * 5)) +
                    (int)(a.Rating * 2)
            })
            .OrderByDescending(x => x.Score)
            .First();

        return MapToDto(best.Astrologer);
    }

    // UPDATE PROFILE (IMPORTANT)
    public async Task<bool> UpdateProfileAsync(Guid userId, UpdateAstrologerDto dto)
    {
        var user = await _db.Users.FindAsync(userId);
        if (user == null) return false;

        var astrologer = await _db.Astrologers
            .FirstOrDefaultAsync(a => a.UserId == userId);

        if (!string.IsNullOrWhiteSpace(dto.ProfilePhoto))
        {
            user.AvatarUrl = dto.ProfilePhoto;
        }

        user.UpdatedAt = DateTime.UtcNow;

        if (astrologer == null)
        {
            user.Role = Domain.Enums.UserRole.Astrologer;

            astrologer = new Domain.Entities.Astrologer
            {
                UserId = userId,
                DisplayName = dto.DisplayName,
                Bio = dto.Bio,
                Specializations = dto.Specializations ?? new List<string>(),
                Languages = dto.Languages ?? new List<string>(),
                Experience = dto.Experience,
                ChatPrice = dto.ChatPrice ?? 0m,
                VoicePrice = dto.VoicePrice ?? 0m,
                VideoPrice = dto.VideoPrice ?? 0m,
                Status = Domain.Enums.AstrologerStatus.Offline,
                StatusUpdatedAt = DateTime.UtcNow,
                CreatedAt = DateTime.UtcNow
            };

            user.AstrologerProfile = astrologer;
            _db.Astrologers.Add(astrologer);
        }
        else
        {
            astrologer.DisplayName = dto.DisplayName;
            astrologer.Languages = dto.Languages ?? astrologer.Languages;
            astrologer.Bio = dto.Bio;
            astrologer.Specializations = dto.Specializations ?? astrologer.Specializations;
            astrologer.Experience = dto.Experience;
            astrologer.ChatPrice = dto.ChatPrice ?? astrologer.ChatPrice;
            astrologer.VoicePrice = dto.VoicePrice ?? astrologer.VoicePrice;
            astrologer.VideoPrice = dto.VideoPrice ?? astrologer.VideoPrice;
        }

        await _db.SaveChangesAsync();
        return true;
    }

    // ✅ MAPPING FUNCTION
    private static AstrologerDto MapToDto(Domain.Entities.Astrologer a)
    {
        return new AstrologerDto
        {
            Id = a.Id,
            UserId = a.UserId,
            DisplayName = a.DisplayName,
            Bio = a.Bio,
            Specializations = a.Specializations,
            Languages = a.Languages,
            Experience = a.Experience,
            ChatPrice = a.ChatPrice,
            VoicePrice = a.VoicePrice,
            VideoPrice = a.VideoPrice,
            ProfilePhoto = a.User.AvatarUrl,
            Rating = a.Rating,
            Status = a.Status.ToString(),
            ActiveChatCount = a.ActiveChatCount,
            MaxConcurrentChats = a.MaxConcurrentChats
        };
    }
}