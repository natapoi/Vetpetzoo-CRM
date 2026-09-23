class Usuario {
    constructor(id, nombre, correo, contraseña, rol, estado,apellido, tipo_documento,numero_documento, telefono, username) {
        this.id = id;
        this.nombre = nombre;
        this.correo = correo;
        this.contraseña = contraseña;
        this.rol = rol;
        this.estado = estado;
        this.apellido = apellido;
        this.tipo_documento = tipo_documento;
        this.numero_documento = numero_documento;
        this.telefono = telefono;
        this.username = username;
    }
}
module.exports = Usuario;