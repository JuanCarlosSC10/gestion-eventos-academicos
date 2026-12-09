using System.ComponentModel.DataAnnotations;

namespace EventosApi.Dtos;

public class InscripcionRequest
{
    [Range(1, int.MaxValue, ErrorMessage = "Selecciona un participante")]
    public int ParticipanteId { get; set; }
}