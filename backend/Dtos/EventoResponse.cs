namespace EventosApi.Dtos;

public class EventoResponse
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public DateTime Fecha { get; set; }
    public string Lugar { get; set; } = string.Empty;
    public string? Descripcion { get; set; }
    public int TotalInscritos { get; set; }
}