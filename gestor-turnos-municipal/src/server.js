import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const HTML = 'text/html; charset=utf-8';
const CSS = 'text/css; charset=utf-8';
const JS = 'text/javascript; charset=utf-8';
const JPG = 'image/jpeg';
const PNG =  'image/png'

const archivos = new Map([
  ['/', ['../frontend/index.html', HTML]],
  ['/solicitud-turnos.html', ['../frontend/solicitud-turnos.html', HTML]],
  ['/disponibilidad.html', ['../frontend/disponibilidad.html', HTML]],
  ['/mis-turnos.html', ['../frontend/mis-turnos.html', HTML]],
  ['/acceso-ciudadano.html', ['../frontend/acceso-ciudadano.html', HTML]],
  ['/css/base.css', ['../frontend/css/base.css', CSS]],
  ['/css/componentes.css', ['../frontend/css/componentes.css', CSS]],
  ['/css/inicio.css', ['../frontend/css/inicio.css', CSS]],
  ['/css/disponibilidad.css', ['../frontend/css/disponibilidad.css', CSS]],
  ['/js/disponibilidad.js', ['../frontend/js/disponibilidad.js', JS]],
  ['/img/ciudad.jpg', ['../frontend/img/ciudad.jpg', JPG]],
  ['/img/lupa.png', ['../frontend/img/lupa.png', PNG]],
  ['/img/usuario.png', ['../frontend/img/usuario.png', PNG]],
  ['/img/licencia.png', ['../frontend/img/licencia.png', PNG]],
  ['/img/salud.png', ['../frontend/img/salud.png', PNG]],
  ['/img/vecinos.png', ['../frontend/img/vecinos.png', PNG]],
  ['/img/flecha-derecha.png', ['../frontend/img/flecha-derecha.png', PNG]],
  ['/img/portal-notebook.jpg', ['../frontend/img/portal-notebook.jpg', JPG]]

]);

function json(res, status, datos) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(datos));
}

export function crearServidor() {
  return createServer(async (req, res) => {
    const ruta = (req.url ?? '/').split('?')[0];

    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET');
      return json(res, 405, { error: 'Método no permitido' });
    }

    if (ruta === '/api/salud') {
      return json(res, 200, { estado: 'ok' });
    }
    if (ruta === '/api/turnos') {
      // TODO: conectar con la base de datos y aplicar autorización.
      return json(res, 200, { turnos: [] });
    }

    const archivo = archivos.get(ruta);
    if (archivo) {
      try {
        const contenido = await readFile(new URL(archivo[0], import.meta.url));
        res.writeHead(200, { 'Content-Type': archivo[1] });
        return res.end(contenido);
      } catch {
        return json(res, 500, { error: 'No se pudo cargar el archivo' });
      }
    }

    return json(res, 404, { error: 'Ruta no encontrada' });
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const puerto = Number(process.env.PORT ?? 3000);
  const host = process.env.HOST ?? '127.0.0.1';
  if (!Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
    throw new Error('PORT debe ser un número entre 1 y 65535');
  }
  crearServidor().listen(puerto, host, () => {
    console.log(`Servidor iniciado en http://${host}:${puerto}`);
  });
}
