const calendario = document.querySelector('#calendario');
const tituloSemana = document.querySelector('#titulo-semana');
const seleccionTexto = document.querySelector('#seleccion-texto');
const continuar = document.querySelector('#continuar');
const filtroTramite = document.querySelector('#filtro-tramite');
const filtroSede = document.querySelector('#filtro-sede');

const diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
const horas = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];
let inicioSemana = inicioLunes(new Date());
let seleccion = null;

function inicioLunes(fecha) {
  const copia = new Date(fecha);
  copia.setHours(0, 0, 0, 0);
  const dia = copia.getDay();
  copia.setDate(copia.getDate() - (dia === 0 ? 6 : dia - 1));
  return copia;
}

function sumarDias(fecha, cantidad) {
  const copia = new Date(fecha);
  copia.setDate(copia.getDate() + cantidad);
  return copia;
}

function mismaFecha(a, b) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

function estaOcupado(indiceDia, indiceHora) {
  const sede = filtroSede.value;
  const semilla = (inicioSemana.getFullYear() + inicioSemana.getMonth() * 3 + indiceDia * 5 + indiceHora * 7 + sede.length);
  return ((semilla + indiceDia + indiceHora) % 5 === 0) || (indiceDia === 2 && indiceHora === 4);
}

function renderizarCalendario() {
  calendario.replaceChildren();

  const finSemana = sumarDias(inicioSemana, 4);
  const formato = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long' });
  tituloSemana.textContent = `${formato.format(inicioSemana)} – ${formato.format(finSemana)}`;

  const esquina = document.createElement('div');
  esquina.className = 'cabecera-hora';
  esquina.setAttribute('role', 'columnheader');
  esquina.textContent = 'Hora';
  calendario.append(esquina);

  diasSemana.forEach((nombreDia, indice) => {
    const fecha = sumarDias(inicioSemana, indice);
    const cabecera = document.createElement('div');
    cabecera.className = 'dia-cabecera';
    if (mismaFecha(fecha, new Date())) cabecera.classList.add('es-hoy');
    cabecera.setAttribute('role', 'columnheader');
    cabecera.innerHTML = `<span>${nombreDia}</span><strong>${fecha.getDate()}</strong>`;
    calendario.append(cabecera);
  });

  horas.forEach((hora, indiceHora) => {
    const etiquetaHora = document.createElement('div');
    etiquetaHora.className = 'hora';
    etiquetaHora.textContent = hora;
    calendario.append(etiquetaHora);

    diasSemana.forEach((_, indiceDia) => {
      const fecha = sumarDias(inicioSemana, indiceDia);
      const ocupado = estaOcupado(indiceDia, indiceHora);
      const slot = document.createElement('button');
      slot.type = 'button';
      slot.className = `slot ${ocupado ? 'ocupado' : 'disponible'}`;
      slot.disabled = ocupado;
      slot.setAttribute('role', 'gridcell');
      slot.setAttribute('aria-label', ocupado
        ? `${diasSemana[indiceDia]} ${fecha.getDate()}, ${hora}: ocupado`
        : `${diasSemana[indiceDia]} ${fecha.getDate()}, ${hora}: disponible`);

      if (!ocupado) {
        slot.addEventListener('click', () => seleccionarHorario(slot, fecha, hora));
      }
      calendario.append(slot);
    });
  });
}

function seleccionarHorario(slot, fecha, hora) {
  document.querySelectorAll('.slot.seleccionado').forEach(item => item.classList.remove('seleccionado'));
  slot.classList.add('seleccionado');
  seleccion = { fecha, hora };

  const formatoFecha = new Intl.DateTimeFormat('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
  seleccionTexto.innerHTML = `<strong>${filtroTramite.value}</strong> · ${filtroSede.options[filtroSede.selectedIndex].text} · ${formatoFecha.format(fecha)}, ${hora} hs`;
  continuar.removeAttribute('aria-disabled');
  continuar.className = 'boton';
}

document.querySelector('#semana-anterior').addEventListener('click', () => {
  inicioSemana = sumarDias(inicioSemana, -7);
  seleccion = null;
  seleccionTexto.textContent = 'Seleccioná un horario disponible.';
  continuar.setAttribute('aria-disabled', 'true');
  renderizarCalendario();
});

document.querySelector('#semana-siguiente').addEventListener('click', () => {
  inicioSemana = sumarDias(inicioSemana, 7);
  seleccion = null;
  seleccionTexto.textContent = 'Seleccioná un horario disponible.';
  continuar.setAttribute('aria-disabled', 'true');
  renderizarCalendario();
});

document.querySelector('#hoy').addEventListener('click', () => {
  inicioSemana = inicioLunes(new Date());
  seleccion = null;
  seleccionTexto.textContent = 'Seleccioná un horario disponible.';
  continuar.setAttribute('aria-disabled', 'true');
  renderizarCalendario();
});

filtroSede.addEventListener('change', () => {
  seleccion = null;
  seleccionTexto.textContent = 'Seleccioná un horario disponible.';
  continuar.setAttribute('aria-disabled', 'true');
  renderizarCalendario();
});

continuar.addEventListener('click', evento => {
  if (!seleccion) {
    evento.preventDefault();
  }
});

renderizarCalendario();
