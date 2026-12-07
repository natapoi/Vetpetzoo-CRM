const tablaUsuarios = document.getElementById('tablaUsuarios');
const formulario = document.getElementById('formularioUsuario');

async function cargarUsuarios() {
    try {
        const resultado = await realizarPeticion('/usuarios');

        const usuarios = Array.isArray(resultado)
            ? resultado
            : resultado.usuarios || resultado.data || [];

        tablaUsuarios.innerHTML = '';

        if (usuarios.length === 0) {
            tablaUsuarios.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center">
                        No hay usuarios registrados.
                    </td>
                </tr>`;
            return;
        }

        usuarios.forEach(usuario => {
            const fila = document.createElement('tr');

            fila.innerHTML = `
                <td>${usuario.id_usuario}</td>
                <td>${usuario.nombre} ${usuario.apellido}</td>
                <td>${usuario.numero_documento}</td>
                <td>${usuario.correo}</td>
                <td>${usuario.username}</td>
                <td>${usuario.rol}</td>
                <td>
                    ${usuario.estado == 1
                        ? '<span class="badge bg-success">Activo</span>'
                        : '<span class="badge bg-secondary">Inactivo</span>'}
                </td>
                <td>
                    <button class="btn btn-sm btn-warning"
                        onclick="editarUsuario(${usuario.id_usuario})">
                        Editar
                    </button>

                    ${usuario.estado == 1
                        ? `<button class="btn btn-sm btn-danger"
                            onclick="desactivarUsuario(${usuario.id_usuario})">
                            Desactivar
                           </button>`
                        : ''}
                </td>`;

            tablaUsuarios.appendChild(fila);
        });

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

function mostrarFormulario() {
    document.getElementById('tituloFormulario').textContent =
        'Registrar usuario';

    document.getElementById('btnGuardar').textContent =
        'Guardar usuario';

    document.getElementById('idUsuario').value = '';
    formulario.reset();

    document.getElementById('password').required = true;
    document.getElementById('formularioContenedor').style.display = 'block';
}

function ocultarFormulario() {
    document.getElementById('formularioContenedor').style.display = 'none';
    formulario.reset();
}

function obtenerDatosFormulario() {
    return {
        nombre: document.getElementById('nombre').value.trim(),
        apellido: document.getElementById('apellido').value.trim(),
        tipo_documento: document.getElementById('tipoDocumento').value.trim(),
        numero_documento: document.getElementById('numeroDocumento').value.trim(),
        correo: document.getElementById('correo').value.trim(),
        telefono: document.getElementById('telefono').value.trim(),
        username: document.getElementById('username').value.trim(),
        contraseña: document.getElementById('password').value,
        rol: document.getElementById('rol').value
    };
}

formulario.addEventListener('submit', async (event) => {
    event.preventDefault();

    const idUsuario = document.getElementById('idUsuario').value;
    const datos = obtenerDatosFormulario();

    try {
        const resultado = await realizarPeticion(
            idUsuario ? `/usuarios/${idUsuario}` : '/usuarios',
            {
                method: idUsuario ? 'PUT' : 'POST',
                body: JSON.stringify(datos)
            }
        );

        await Swal.fire({
            icon: 'success',
            title: idUsuario ? 'Usuario actualizado' : 'Usuario registrado',
            text: resultado.message || 'Operación realizada correctamente.'
        });

        ocultarFormulario();
        cargarUsuarios();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
});

async function editarUsuario(idUsuario) {
    try {
        const resultado = await realizarPeticion(`/usuarios/${idUsuario}`);

        const usuario = resultado.usuario || resultado.data || resultado;

        document.getElementById('idUsuario').value = usuario.id_usuario;
        document.getElementById('nombre').value = usuario.nombre;
        document.getElementById('apellido').value = usuario.apellido;
        document.getElementById('tipoDocumento').value = usuario.tipo_documento;
        document.getElementById('numeroDocumento').value = usuario.numero_documento;
        document.getElementById('correo').value = usuario.correo;
        document.getElementById('telefono').value = usuario.telefono;
        document.getElementById('username').value = usuario.username;
        document.getElementById('password').value = '';
        document.getElementById('rol').value = usuario.rol;

        document.getElementById('password').required = false;

        document.getElementById('tituloFormulario').textContent =
            'Editar usuario';

        document.getElementById('btnGuardar').textContent =
            'Actualizar usuario';

        document.getElementById('formularioContenedor').style.display = 'block';

        window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

async function desactivarUsuario(idUsuario) {
    const confirmacion = await Swal.fire({
        title: '¿Desactivar usuario?',
        text: 'El usuario no podrá iniciar sesión.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, desactivar',
        cancelButtonText: 'Cancelar'
    });

    if (!confirmacion.isConfirmed) return;

    try {
        const resultado = await realizarPeticion(
            `/usuarios/${idUsuario}`,
            { method: 'PATCH' }
        );

        await Swal.fire(
            'Usuario desactivado',
            resultado.message || 'El usuario fue desactivado correctamente.',
            'success'
        );

        cargarUsuarios();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

cargarUsuarios();
