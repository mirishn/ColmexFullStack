namespace Colmex.Services;

/// <summary>"Jwt" section of the configuration. The Key comes from user-secrets or an environment variable.</summary>
public class JwtOptions
{
    public const string SectionName = "Jwt";

    /// <summary>Name of the HttpOnly cookie that carries the token.</summary>
    public const string CookieName = "colmex_auth";

    public string Issuer { get; set; } = "Colmex";

    public string Audience { get; set; } = "Colmex";

    /// <summary>Signing key (base64 or plain text, at least 32 bytes).</summary>
    public string Key { get; set; } = string.Empty;

    public int ExpiresMinutes { get; set; } = 10080; // 7 days
}
