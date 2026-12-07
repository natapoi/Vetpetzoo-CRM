
// Formulario de inicio de sesión
const formularioLogin = document.getElementById('loginForm');

formularioLogin.addEventListener('submit', async (event) => {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const contraseña = document.getElementById('password').value;
    const mensaje = document.getElementById('mensajeLogin');

    mensaje.textContent = '';

    try {
        // Enviar credenciales al backend
        const respuesta = await fetch('/api/usuarios/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: username,
                contraseña: contraseña
            })
        });

        const data = await respuesta.json();

        // Verificar si las credenciales son incorrectas
        if (!respuesta.ok) {
            mensaje.textContent = data.message || 'No fue posible iniciar sesión.';
            return;
        }

        // Obtener token y datos del usuario
        const resultado = data.usuario;
        const usuario = resultado.usuario;
        const token = resultado.token;

        // Guardar información de la sesión
        localStorage.setItem('token', token);
        localStorage.setItem('usuario', JSON.stringify(usuario));

        // Redireccionar según el rol
        switch (usuario.rol) {
            case 'ADMIN':
                window.location.href = 'dashboard-admin.html';
                break;

            case 'VETERINARIO':
                window.location.href = 'dashboard-veterinario.html';
                break;

            case 'CLIENTE':
                window.location.href = 'dashboard-cliente.html';
                break;

            default:
                localStorage.removeItem('token');
                localStorage.removeItem('usuario');
                mensaje.textContent = 'El rol del usuario no está reconocido.';
        }

    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        mensaje.textContent = 'No se pudo conectar con el servidor. Intenta nuevamente.';
    }
});
