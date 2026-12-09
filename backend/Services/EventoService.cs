using EventosApi.Data;
using EventosApi.Dtos;
using EventosApi.Models;
using Microsoft.EntityFrameworkCore;

namespace EventosApi.Services;

public class EventoService : IEventoService
{
    private readonly AppDbContext _context;

    public EventoService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<EventoResponse>> ListarAsync(string? buscar)
    {
        var consulta = _context.Eventos.AsQueryable();

        if (!string.IsNullOrWhiteSpace(buscar))
        {
            consulta = consulta.Where(e => e.Nombre.Contains(buscar)
                || e.Tipo.Contains(buscar)
                || e.Lugar.Contains(buscar));
        }

        return await ConvertirARespuesta(consulta.OrderBy(e => e.Fecha)).ToListAsync();
    }

    public async Task<EventoResponse?> ObtenerAsync(int id)
    {
        var consulta = _context.Eventos.Where(e => e.Id == id);
        return await ConvertirARespuesta(consulta).FirstOrDefaultAsync();
    }

    public async Task<EventoResponse> CrearAsync(EventoRequest request)
    {
        var evento = new Evento();
        CopiarDatos(request, evento);

        _context.Eventos.Add(evento);
        await _context.SaveChangesAsync();

        return (await ObtenerAsync(evento.Id))!;
    }

    public async Task<bool> ActualizarAsync(int id, EventoRequest request)
    {
        var evento = await _context.Eventos.FindAsync(id);
        if (evento == null) return false;

        CopiarDatos(request, evento);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> EliminarAsync(int id)
    {
        var evento = await _context.Eventos.FindAsync(id);
        if (evento == null) return false;

        _context.Eventos.Remove(evento);
        await _context.SaveChangesAsync();
        return true;
    }

    private static void CopiarDatos(EventoRequest request, Evento evento)
    {
        evento.Nombre = request.Nombre.Trim();
        evento.Tipo = request.Tipo;
        evento.Fecha = request.Fecha!.Value;
        evento.Lugar = request.Lugar.Trim();
        evento.Descripcion = request.Descripcion?.Trim();
    }

    private static IQueryable<EventoResponse> ConvertirARespuesta(IQueryable<Evento> consulta)
    {
        return consulta.Select(e => new EventoResponse
        {
            Id = e.Id,
            Nombre = e.Nombre,
            Tipo = e.Tipo,
            Fecha = e.Fecha,
            Lugar = e.Lugar,
            Descripcion = e.Descripcion,
            TotalInscritos = e.Inscripciones.Count
        });
    }
}