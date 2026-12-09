using EventosApi.Dtos;
using EventosApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace EventosApi.Controllers;

[ApiController]
[Route("api/eventos/{eventoId}/inscripciones")]
public class InscripcionesController : ControllerBase
{
    private readonly IInscripcionService _inscripcionService;

    public InscripcionesController(IInscripcionService inscripcionService)
    {
        _inscripcionService = inscripcionService;
    }

    [HttpGet]
    public async Task<ActionResult<List<InscritoResponse>>> Listar(int eventoId)
    {
        var inscritos = await _inscripcionService.ListarAsync(eventoId);
        if (inscritos == null) return NotFound(new { mensaje = "Evento no encontrado" });

        return Ok(inscritos);
    }

    [HttpPost]
    public async Task<IActionResult> Inscribir(int eventoId, InscripcionRequest request)
    {
        var resultado = await _inscripcionService.InscribirAsync(eventoId, request.ParticipanteId);

        return resultado switch
        {
            ResultadoInscripcion.EventoNoExiste => NotFound(new { mensaje = "Evento no encontrado" }),
            ResultadoInscripcion.ParticipanteNoExiste => NotFound(new { mensaje = "Participante no encontrado" }),
            ResultadoInscripcion.YaInscrito => Conflict(new { mensaje = "El participante ya está inscrito" }),
            _ => StatusCode(201, new { mensaje = "Inscripción registrada" })
        };
    }
}