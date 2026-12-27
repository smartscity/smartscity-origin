import type { APIRoute } from 'astro';
import { locales, type Locale } from '../../../../i18n';
import { getVisual, visuals } from '../../../../lib/workflow-visuals';
export const getStaticPaths = () =>
  locales.flatMap((lang) =>
    visuals.map((visual) => ({ params: { lang, visual } })),
  );
export const GET: APIRoute = ({ params }) =>
  new Response(
    getVisual(params.visual as (typeof visuals)[number], params.lang as Locale)
      .script,
    { headers: { 'Content-Type': 'text/javascript; charset=utf-8' } },
  );
