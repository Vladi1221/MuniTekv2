import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const archivos = new Map([
  ['/', ['../public/index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['../public/styles.css', 'text/css; charset=utf-8']],
  ['/app.js', ['../public/app.js', 'text/javascript; charset=utf-8']]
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
