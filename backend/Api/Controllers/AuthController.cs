using Api.Dtos;
using Api.Services;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AuthService _service;
    private readonly IAntiforgery _antiforgery;

    public AuthController(AuthService service, IAntiforgery antiforgery)
    {
        _service = service;
        _antiforgery = antiforgery;
    }

    [HttpGet("csrf")]
    public ActionResult<CsrfTokenDto> Csrf()
    {
        var tokens = _antiforgery.GetAndStoreTokens(HttpContext);
        return Ok(new CsrfTokenDto { Token = tokens.RequestToken ?? "" });
    }

    [HttpPost("register")]
    public async Task<ActionResult<UserResponseDto>> Register(RegisterDto dto)
    {
        var result = await _service.RegisterAsync(dto);
        if (!result.Succeeded)
        {
            foreach (var error in result.Errors)
            {
                ModelState.AddModelError(error.Code, error.Description);
            }
            return ValidationProblem(ModelState);
        }

        var gebruiker = await _service.GetByEmailAsync(dto.Email);
        return StatusCode(StatusCodes.Status201Created, gebruiker);
    }

    [HttpPost("login")]
    public async Task<ActionResult<UserResponseDto>> Login(LoginDto dto)
    {
        var gelukt = await _service.LoginAsync(dto);
        if (!gelukt)
        {
            return Unauthorized();
        }

        var gebruiker = await _service.GetByEmailAsync(dto.Email);
        return Ok(gebruiker);
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await _service.LogoutAsync();
        return NoContent();
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<ActionResult<UserResponseDto>> Me()
    {
        var gebruiker = await _service.GetHuidigeGebruikerAsync(User);
        if (gebruiker == null)
        {
            return Unauthorized();
        }
        return Ok(gebruiker);
    }
}
