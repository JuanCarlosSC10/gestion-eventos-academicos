namespace EventosApi.Models;

public class Inscripcion
{
    public int Id { get; set; }
    public DateTime FechaInscripcion { get; set; } = DateTime.Now;

    public int EventoId { get; set; }
    public Evento? Evento { get; set; }

    public int ParticipanteId { get; set; }
    public Participante? Participante { get; set; }
}