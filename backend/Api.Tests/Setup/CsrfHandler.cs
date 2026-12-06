using System.Net.Http.Json;
using Api.Dtos;

namespace Api.Tests.Setup;

public class CsrfHandler : DelegatingHandler
{
    protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
    {
        if (request.Method != HttpMethod.Get)
        {
            var tokenVerzoek = new HttpRequestMessage(HttpMethod.Get, new Uri(request.RequestUri!, "/api/auth/csrf"));
            var tokenResponse = await base.SendAsync(tokenVerzoek, cancellationToken);
            var csrf = await tokenResponse.Content.ReadFromJsonAsync<CsrfTokenDto>(cancellationToken);
            request.Headers.Add("X-XSRF-TOKEN", csrf!.Token);
        }

        return await base.SendAsync(request, cancellationToken);
    }
}
