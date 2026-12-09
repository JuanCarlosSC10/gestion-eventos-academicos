using EventosApi.Data;
using EventosApi.Dtos;
using EventosApi.Models;
using Microsoft.EntityFrameworkCore;

namespace EventosApi.Services;

public interface IParticipanteService
{
    Task<List<ParticipanteResponse>> ListarAsync();
    Task<ParticipanteResponse?> CrearAsync(ParticipanteRequest request);
}

public class ParticipanteService : IParticipanteService
{
    private readonly AppDbContext _context;

    public ParticipanteService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<ParticipanteResponse>> ListarAsync()
    {
        return await _context.Participantes
            .OrderBy(p => p.Nombre)
            .Select(p => new ParticipanteResponse
            {
                Id = p.Id,
                Nombre = p.Nombre,
                Correo = p.Correo,
                Tipo = p.Tipo
            })
            .ToListAsync();
    }

    public async Task<ParticipanteResponse?> CrearAsync(ParticipanteRequest request)
    {
        var correo = request.Correo.Trim().ToLower();

        // devuelve null si el correo ya existe
        if (await _context.Participantes.AnyAsync(p => p.Correo == correo)) return null;

        var participante = new Participante
        {
            Nombre = request.Nombre.Trim(),
            Correo = correo,
            Tipo = request.Tipo
        };

        _context.Participantes.Add(participante);
        await _context.SaveChangesAsync();

        return new ParticipanteResponse
        {
            Id = participante.Id,
            Nombre = participante.Nombre,
            Correo = participante.Correo,
            Tipo = participante.Tipo
        };
    }
}