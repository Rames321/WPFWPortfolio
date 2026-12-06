using System.Net;
using Api.Tests.Setup;

namespace Api.Tests.Auth;

[Collection("Api")]
public class LogoutTests : ApiTestBase
{
    private const string Route = "/api/auth/logout";

    public LogoutTests(PortfolioApiFactory factory) : base(factory)
    {
    }

    [Fact]
    public async Task Logout_NaLogin_Geeft204EnDaarnaGeenToegangMeer()
    {
        // Arrange
        var client = await Factory.LoginAlsAsync(PortfolioApiFactory.EditorEmail);

        // Act
        var response = await client.PostAsync(Route, null);

        // Assert
        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
        var me = await client.GetAsync("/api/auth/me");
        Assert.Equal(HttpStatusCode.Unauthorized, me.StatusCode);
    }

    [Fact]
    public async Task Logout_ZonderLogin_Geeft204()
    {
        // Arrange
        var client = Factory.MaakClient();

        // Act
        var response = await client.PostAsync(Route, null);

        // Assert
        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
    }
}
