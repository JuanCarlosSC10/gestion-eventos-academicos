using EventosApi.Data;
using EventosApi.Dtos;
using EventosApi.Models;
using Microsoft.EntityFrameworkCore;

namespace EventosApi.Services;

public interface IInscripcionService
{
    Task<List<InscritoResponse>?> ListarAsync(int eventoId);
    Task<ResultadoInscripcion> InscribirAsync(int eventoId, int participanteId);
}

public class InscripcionService : IInscripcionService
{
    private readonly AppDbContext _context;

    public InscripcionService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<InscritoResponse>?> ListarAsync(int eventoId)
    {
        if (!await _context.Eventos.AnyAsync(e => e.Id == eventoId)) return null;

        return await _context.Inscripciones
            .Where(i => i.EventoId == eventoId)
            .OrderBy(i => i.Participante!.Nombre)
            .Select(i => new InscritoResponse
            {
                ParticipanteId = i.ParticipanteId,
                Nombre = i.Participante!.Nombre,
                Correo = i.Participante.Correo,
                Tipo = i.Participante.Tipo,
                FechaInscripcion = i.FechaInscripcion
            })
            .ToListAsync();
    }

    public async Task<ResultadoInscripcion> InscribirAsync(int eventoId, int participanteId)
    {
        if (!await _context.Eventos.AnyAsync(e => e.Id == eventoId))
            return ResultadoInscripcion.EventoNoExiste;

        if (!await _context.Participantes.AnyAsync(p => p.Id == participanteId))
            return ResultadoInscripcion.ParticipanteNoExiste;

        var yaInscrito = await _context.Inscripciones
            .AnyAsync(i => i.EventoId == eventoId && i.ParticipanteId == participanteId);

        if (yaInscrito) return ResultadoInscripcion.YaInscrito;

        _context.Inscripciones.Add(new Inscripcion
        {
            EventoId = eventoId,
            ParticipanteId = participanteId
        });
        await _context.SaveChangesAsync();

        return ResultadoInscripcion.Correcto;
    }
}