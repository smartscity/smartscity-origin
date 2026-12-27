import type { APIRoute } from 'astro';
import { locales, type Locale } from '../../../../i18n';
import { getConsole } from '../../../../lib/agent-network';
export const getStaticPaths = () =>
  locales.map((lang) => ({ params: { lang } }));
export const GET: APIRoute = ({ params }) =>
  new Response(getConsole(params.lang as Locale).script, {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
