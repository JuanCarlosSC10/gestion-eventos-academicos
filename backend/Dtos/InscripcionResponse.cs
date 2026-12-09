namespace EventosApi.Dtos;

public class InscritoResponse
{
    public int ParticipanteId { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string Correo { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public DateTime FechaInscripcion { get; set; }
}