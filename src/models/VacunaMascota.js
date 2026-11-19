class VacunaMascota {
    constructor(fechaAplicacion, dosis, observaciones, idMascota, idVacunas) {
        this.fechaAplicacion = fechaAplicacion;
        this.dosis = dosis;
        this.observaciones = observaciones;
        this.idMascota = idMascota;
        this.idVacunas = idVacunas;
    }
}

module.exports = VacunaMascota;