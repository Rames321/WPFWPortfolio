using System.Net;
using System.Net.Http.Json;
using Api.Dtos;
using Api.Tests.Setup;

namespace Api.Tests.Auth;

[Collection("Api")]
public class CsrfTests : ApiTestBase
{
    public CsrfTests(PortfolioApiFactory factory) : base(factory)
    {
    }

    [Fact]
    public async Task Csrf_Geeft200MetToken()
    {
        var client = Factory.MaakClientZonderCsrf();

        var response = await client.GetAsync("/api/auth/csrf");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var body = await response.Content.ReadFromJsonAsync<CsrfTokenDto>();
        Assert.False(string.IsNullOrEmpty(body!.Token));
    }

    [Fact]
    public async Task Login_ZonderCsrfToken_Geeft400()
    {
        var client = Factory.MaakClientZonderCsrf();
        var verzoek = new { email = PortfolioApiFactory.EditorEmail, password = Factory.Wachtwoord };

        var response = await client.PostAsJsonAsync("/api/auth/login", verzoek);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }
}
