using System.ComponentModel.DataAnnotations;

namespace EventosApi.Models;

public class Evento
{
    public int Id { get; set; }

    [Required, MaxLength(100)]
    public string Nombre { get; set; } = string.Empty;

    // Académico, Conferencia, Taller o Seminario
    [Required, MaxLength(20)]
    public string Tipo { get; set; } = string.Empty;

    public DateTime Fecha { get; set; }

    [Required, MaxLength(100)]
    public string Lugar { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Descripcion { get; set; }

    // inscritos en el evento
    public List<Inscripcion> Inscripciones { get; set; } = new();
}