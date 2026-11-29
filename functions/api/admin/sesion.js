import { json, usuarioDe } from '../../_lib/util.js'

export async function onRequestGet({ request, env }) {
  const usuario = await usuarioDe(request, env)
  return usuario ? json({ usuario }) : json({ error: 'Sin sesión' }, 401)
}
