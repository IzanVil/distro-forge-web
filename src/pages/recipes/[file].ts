import type { APIRoute } from 'astro';
import { loadRecipes } from '../../lib/recipes';

export async function getStaticPaths() {
  return (await loadRecipes()).map(({ id, text }) => ({ params: { file: `${id}.json` }, props: { text } }));
}

export const GET: APIRoute = ({ props }) => new Response(props.text, { headers: { 'content-type': 'application/json' } });
