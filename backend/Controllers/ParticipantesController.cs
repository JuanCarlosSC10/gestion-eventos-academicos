using EventosApi.Dtos;
using EventosApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace EventosApi.Controllers;

[ApiController]
[Route("api/participantes")]
public class ParticipantesController : ControllerBase
{
    private readonly IParticipanteService _participanteService;

    public ParticipantesController(IParticipanteService participanteService)
    {
        _participanteService = participanteService;
    }

    [HttpGet]
    public async Task<ActionResult<List<ParticipanteResponse>>> Listar()
    {
        return Ok(await _participanteService.ListarAsync());
    }

    [HttpPost]
    public async Task<ActionResult<ParticipanteResponse>> Crear(ParticipanteRequest request)
    {
        var participante = await _participanteService.CrearAsync(request);
        if (participante == null) return Conflict(new { mensaje = "Ese correo ya está registrado" });

        return StatusCode(201, participante);
    }
}