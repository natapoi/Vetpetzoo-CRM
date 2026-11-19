
class HistorialClinico {
    constructor(
        fecha,
        diagnostico,
        tratamiento,
        observaciones,
        idUsuario,
        idVeterinario,
        idMascota
    ) {
        this.fecha = fecha;
        this.diagnostico = diagnostico;
        this.tratamiento = tratamiento;
        this.observaciones = observaciones;
        this.idUsuario = idUsuario;
        this.idVeterinario = idVeterinario;
        this.idMascota = idMascota;
    }
}

module.exports = HistorialClinico;
