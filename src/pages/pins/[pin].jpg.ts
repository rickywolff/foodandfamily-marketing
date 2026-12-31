import type { APIRoute } from 'astro'
import { draw, pins, type Pin } from '../../lib/pins'

export const getStaticPaths = () => pins.map((pin) => ({ params: { pin: pin.name }, props: { pin } }))
export const GET: APIRoute<{ pin: Pin }> = async ({ props }) => new Response(new Uint8Array(await draw(props.pin)), { headers: { 'Content-Type': 'image/jpeg' } })
