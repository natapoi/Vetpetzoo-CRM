
const tablaClientes = document.getElementById('tablaClientes');
const formularioCliente = document.getElementById('formularioCliente');

// Consultar y mostrar todos los clientes
async function cargarClientes() {
    try {
        const resultado = await realizarPeticion('/clientes');

        const clientes = Array.isArray(resultado)
            ? resultado
            : resultado.clientes || resultado.data || [];

        tablaClientes.innerHTML = '';

        if (!clientes.length) {
            tablaClientes.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
                        No hay clientes registrados.
                    </td>
                </tr>`;
            return;
        }

        clientes.forEach(cliente => {
            const fila = document.createElement('tr');

            const valores = [
                cliente.id_cliente,
                `${cliente.nombre || ''} ${cliente.apellido || ''}`,
                cliente.correo || '',
                cliente.telefono || '',
                cliente.direccion || ''
            ];

            valores.forEach(valor => {
                const celda = document.createElement('td');
                celda.textContent = valor;
                fila.appendChild(celda);
            });

            const acciones = document.createElement('td');

            const botonEditar = document.createElement('button');
            botonEditar.textContent = 'Editar';
            botonEditar.className = 'btn btn-sm btn-warning';
            botonEditar.addEventListener('click', () => {
                editarCliente(cliente.id_cliente);
            });

            acciones.appendChild(botonEditar);
            fila.appendChild(acciones);

            tablaClientes.appendChild(fila);
        });

    } catch (error) {
        tablaClientes.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">
                    ${error.message}
                </td>
            </tr>`;
    }
}

// Mostrar formulario para registrar
function mostrarFormulario() {
    formularioCliente.reset();

    document.getElementById('idCliente').value = '';
    document.getElementById('tituloFormulario').textContent =
        'Registrar cliente';

    document.getElementById('btnGuardar').textContent =
        'Guardar cliente';

    document.getElementById('campoUsuario').style.display = 'block';
    document.getElementById('idUsuario').required = true;

    document.getElementById('formularioContenedor').style.display = 'block';
}

// Ocultar formulario
function ocultarFormulario() {
    document.getElementById('formularioContenedor').style.display = 'none';
    formularioCliente.reset();
}

// Registrar o actualizar cliente
formularioCliente.addEventListener('submit', async (event) => {
    event.preventDefault();

    const idCliente = document.getElementById('idCliente').value;
    const direccion = document.getElementById('direccion').value.trim();

    try {
        let resultado;

        if (idCliente) {
            resultado = await realizarPeticion(`/clientes/${idCliente}`, {
                method: 'PUT',
                body: JSON.stringify({ direccion })
            });
        } else {
            const id_usuario = Number(
                document.getElementById('idUsuario').value
            );

            resultado = await realizarPeticion('/clientes', {
                method: 'POST',
                body: JSON.stringify({
                    id_usuario,
                    direccion
                })
            });
        }

        await Swal.fire({
            icon: 'success',
            title: idCliente ? 'Cliente actualizado' : 'Cliente registrado',
            text: resultado.mensaje || 'Operación realizada correctamente.'
        });

        ocultarFormulario();
        cargarClientes();

    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'No se pudo completar la operación',
            text: error.message
        });
    }
});

// Consultar un cliente para editar su dirección
async function editarCliente(idCliente) {
    try {
        const resultado = await realizarPeticion(`/clientes/${idCliente}`);

        const cliente = resultado.cliente || resultado.data || resultado;

        document.getElementById('idCliente').value = cliente.id_cliente;
        document.getElementById('direccion').value = cliente.direccion || '';

        document.getElementById('tituloFormulario').textContent =
            'Editar dirección del cliente';

        document.getElementById('btnGuardar').textContent =
            'Actualizar cliente';

        document.getElementById('campoUsuario').style.display = 'none';
        document.getElementById('idUsuario').required = false;

        document.getElementById('formularioContenedor').style.display = 'block';

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

// Cargar clientes al abrir la página
cargarClientes();
