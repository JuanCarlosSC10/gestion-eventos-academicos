using EventosApi.Dtos;

namespace EventosApi.Services;

public interface IEventoService
{
    Task<List<EventoResponse>> ListarAsync(string? buscar);
    Task<EventoResponse?> ObtenerAsync(int id);
    Task<EventoResponse> CrearAsync(EventoRequest request);
    Task<bool> ActualizarAsync(int id, EventoRequest request);
    Task<bool> EliminarAsync(int id);
}