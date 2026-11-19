
class Cita {
    constructor(fecha, hora, motivo, estado, idUsuario, idVeterinario, idMascota) {
        this.fecha = fecha;
        this.hora = hora;
        this.motivo = motivo;
        this.estado = estado;
        this.idUsuario = idUsuario;
        this.idVeterinario = idVeterinario;
        this.idMascota = idMascota;
    }
}

module.exports = Cita;
