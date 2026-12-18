const estado = document.querySelector('#estado');
const turnos = document.querySelector('#turnos');

async function cargarInicio() {
  try {
    const respuesta = await fetch('/api/salud');
    if (!respuesta.ok) throw new Error('Sin conexión');
    estado.textContent = 'Servidor conectado.';

    const lista = await fetch('/api/turnos');
    if (!lista.ok) throw new Error('No se pudieron cargar los turnos');
    const datos = await lista.json();
    turnos.textContent = datos.turnos.length === 0
      ? 'No hay turnos registrados.'
      : `Turnos registrados: ${datos.turnos.length}`;
  } catch {
    estado.textContent = 'No se pudo cargar la información.';
  }
}

cargarInicio();
