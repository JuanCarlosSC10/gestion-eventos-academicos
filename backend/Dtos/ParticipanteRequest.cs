using System.ComponentModel.DataAnnotations;

namespace EventosApi.Dtos;

public class ParticipanteRequest
{
    [Required(ErrorMessage = "El nombre es obligatorio")]
    [MaxLength(100)]
    public string Nombre { get; set; } = string.Empty;

    [Required(ErrorMessage = "El correo es obligatorio")]
    [EmailAddress(ErrorMessage = "El correo no es válido")]
    [MaxLength(100)]
    public string Correo { get; set; } = string.Empty;

    [Required(ErrorMessage = "El tipo es obligatorio")]
    [AllowedValues("Estudiante", "Docente", ErrorMessage = "Tipo no válido")]
    public string Tipo { get; set; } = string.Empty;
}