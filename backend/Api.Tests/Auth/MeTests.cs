using System.Net;
using System.Net.Http.Json;
using Api.Dtos;
using Api.Tests.Setup;

namespace Api.Tests.Auth;

[Collection("Api")]
public class MeTests : ApiTestBase
{
    private const string Route = "/api/auth/me";

    public MeTests(PortfolioApiFactory factory) : base(factory)
    {
    }

    [Fact]
    public async Task Me_ZonderLogin_Geeft401()
    {
        // Arrange
        var client = Factory.MaakClient();

        // Act
        var response = await client.GetAsync(Route);

        // Assert
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Theory]
    [InlineData(PortfolioApiFactory.GastEmail, "Gast")]
    [InlineData(PortfolioApiFactory.EditorEmail, "Editor")]
    [InlineData(PortfolioApiFactory.AdminEmail, "Admin")]
    public async Task Me_NaLogin_GeeftEmailEnRol(string email, string rol)
    {
        // Arrange
        var client = await Factory.LoginAlsAsync(email);

        // Act
        var response = await client.GetAsync(Route);

        // Assert
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var body = await response.Content.ReadFromJsonAsync<UserResponseDto>();
        Assert.Equal(email, body!.Email);
        Assert.Contains(rol, body.Rollen);
    }
}
