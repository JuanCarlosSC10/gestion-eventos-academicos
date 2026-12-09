using EventosApi.Dtos;
using EventosApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace EventosApi.Controllers;

[ApiController]
[Route("api/eventos")]
public class EventosController : ControllerBase
{
    private readonly IEventoService _eventoService;

    public EventosController(IEventoService eventoService)
    {
        _eventoService = eventoService;
    }

    [HttpGet]
    public async Task<ActionResult<List<EventoResponse>>> Listar([FromQuery] string? buscar)
    {
        return Ok(await _eventoService.ListarAsync(buscar));
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<EventoResponse>> Obtener(int id)
    {
        var evento = await _eventoService.ObtenerAsync(id);
        if (evento == null) return NotFound(new { mensaje = "Evento no encontrado" });

        return Ok(evento);
    }

    [HttpPost]
    public async Task<ActionResult<EventoResponse>> Crear(EventoRequest request)
    {
        var evento = await _eventoService.CrearAsync(request);
        return CreatedAtAction(nameof(Obtener), new { id = evento.Id }, evento);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Actualizar(int id, EventoRequest request)
    {
        var actualizado = await _eventoService.ActualizarAsync(id, request);
        if (!actualizado) return NotFound(new { mensaje = "Evento no encontrado" });

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var eliminado = await _eventoService.EliminarAsync(id);
        if (!eliminado) return NotFound(new { mensaje = "Evento no encontrado" });

        return NoContent();
    }
}