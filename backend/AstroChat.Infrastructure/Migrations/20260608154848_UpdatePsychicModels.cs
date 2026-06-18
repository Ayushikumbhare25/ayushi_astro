using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace AstroChat.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class UpdatePsychicModels : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "ChatPrice",
                table: "Astrologers",
                type: "numeric",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<string>(
                name: "Experience",
                table: "Astrologers",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<decimal>(
                name: "VideoPrice",
                table: "Astrologers",
                type: "numeric",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<decimal>(
                name: "VoicePrice",
                table: "Astrologers",
                type: "numeric",
                nullable: false,
                defaultValue: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ChatPrice",
                table: "Astrologers");

            migrationBuilder.DropColumn(
                name: "Experience",
                table: "Astrologers");

            migrationBuilder.DropColumn(
                name: "VideoPrice",
                table: "Astrologers");

            migrationBuilder.DropColumn(
                name: "VoicePrice",
                table: "Astrologers");
        }
    }
}
