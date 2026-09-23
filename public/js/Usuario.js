const formularioUsuario =
    document.getElementById('formularioUsuario');

formularioUsuario.addEventListener('submit', async (event) => {

    event.preventDefault();

    const datosUsuario = {
        nombre: document.getElementById('nombre').value,
        apellido: document.getElementById('apellido').value,
        tipoDocumento: document.getElementById('tipoDocumento').value,
        numeroDocumento: document.getElementById('numeroDocumento').value,
        correo: document.getElementById('correo').value,
        telefono: document.getElementById('telefono').value,
        username: document.getElementById('username').value,
        password: document.getElementById('password').value,
        rol: document.getElementById('rol').value
    };
    

    try {
        const respuesta = await fetch(
        '/api/usuarios',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datosUsuario)
        }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(resultado.message || 'Error al registrar usuario');
    }
    await Swal.fire({
        icon: 'success',
        title: 'Usuario registrado exitosamente',
        text: resultado.message
    });
    formularioUsuario.reset();
} catch (error) {
    await Swal.fire({
        icon: 'error',
        title: 'Error al registrar usuario',
        text: error.message
    });
}
});