using EventosApi.Models;
using Microsoft.EntityFrameworkCore;

namespace EventosApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Evento> Eventos { get; set; }
    public DbSet<Participante> Participantes { get; set; }
    public DbSet<Inscripcion> Inscripciones { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // el correo no se puede repetir
        modelBuilder.Entity<Participante>()
            .HasIndex(p => p.Correo)
            .IsUnique();

        // nadie se inscribe dos veces al mismo evento
        modelBuilder.Entity<Inscripcion>()
            .HasIndex(i => new { i.EventoId, i.ParticipanteId })
            .IsUnique();
    }
}