import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { crearServidor } from '../src/server.js';

const servidor = crearServidor();
let url;

before(async () => {
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening');
  url = `http://127.0.0.1:${servidor.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    servidor.close(error => error ? reject(error) : resolve());
  });
});

test('el frontend responde', async () => {
  const respuesta = await fetch(url);
  assert.equal(respuesta.status, 200);
  assert.match(await respuesta.text(), /Gestor municipal de turnos/);
});

test('la API de salud responde', async () => {
  const respuesta = await fetch(url + '/api/salud');
  assert.deepEqual(await respuesta.json(), { estado: 'ok' });
  assert.equal(respuesta.status, 200);
});

test('el listado inicial está vacío', async () => {
  const respuesta = await fetch(url + '/api/turnos');
  assert.deepEqual(await respuesta.json(), { turnos: [] });
  assert.equal(respuesta.status, 200);
});

test('las rutas desconocidas devuelven 404', async () => {
  const respuesta = await fetch(url + '/ruta-inexistente');
  assert.equal(respuesta.status, 404);
});
