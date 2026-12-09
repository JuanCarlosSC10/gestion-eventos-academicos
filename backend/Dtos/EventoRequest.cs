using System.ComponentModel.DataAnnotations;

namespace EventosApi.Dtos;

public class EventoRequest
{
    [Required(ErrorMessage = "El nombre es obligatorio")]
    [MaxLength(100)]
    public string Nombre { get; set; } = string.Empty;

    [Required(ErrorMessage = "El tipo es obligatorio")]
    [AllowedValues("Académico", "Conferencia", "Taller", "Seminario", ErrorMessage = "Tipo no válido")]
    public string Tipo { get; set; } = string.Empty;

    [Required(ErrorMessage = "La fecha es obligatoria")]
    public DateTime? Fecha { get; set; }

    [Required(ErrorMessage = "El lugar es obligatorio")]
    [MaxLength(100)]
    public string Lugar { get; set; } = string.Empty;

    [MaxLength(500)]
    public string? Descripcion { get; set; }
}