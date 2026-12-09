using System.ComponentModel.DataAnnotations;

namespace EventosApi.Models;

public class Participante
{
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string Nombre { get; set; } = string.Empty;

    [Required, MaxLength(100)]
    public string Correo { get; set; } = string.Empty;

    // Estudiante o Docente
    [Required, MaxLength(20)]
    public string Tipo { get; set; } = string.Empty;

    // eventos en los que está inscrito
    public List<Inscripcion> Inscripciones { get; set; } = new();
}