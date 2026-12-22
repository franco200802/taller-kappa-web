/**
 * Política de contenido del sitio (decisión del dueño, 22/12/2026; CONTEXTO_PROYECTO.md §5r): temas que los textos no
 * tocan, en español y en inglés. Es una sola lista para el código (tests/unit/claims.test.mjs) y para el sitio construido
 * (tests/dist/dist.test.mjs). Si el dueño decide volver a publicar uno, se saca de acá en ese mismo cambio.
 */
export const EXCLUDED = {
  // Con tilde: `/garantia/` es una URL publicada (hoy, cuidados de los muebles) y puede aparecer.
  garantía: /garant(ía|iz)|warrant|guarantee|de por vida|lifetime/i,
  'espesores y medidas del banco y la base': /\b1[02] ?mm\b|\b(77|101)( ?mm\b|\/101)|\b(73|105) ?cm\b|\b38 ?x ?38\b/i,
  'tipo de hierro o de cuero': /maciz[oa]|solid[- ](iron|steel)|varilla|vacuno|cowhide|curtid|tanned|cuero suela|primera (selección|calidad)|1ra|first[- ]grade|full[- ]grain|torneada/i,
  'servicios sin cargo': /sin (costo|cargo|recargo)|gratis|gratuit|bonificad|free of charge|(no|without) (extra|additional) (cost|charge)|\bfree (shipping|pickup|delivery|packaging)/i,
  'prestaciones': /indeformab|deformaci|anticorros|corrosi|\bresisten|resistant|doble capa|double[- ]coat|balance(o|e)\b|wobbl|durab(le|ilidad|ility)|intemperie|rayos UV|UV rays|weather[- ]?(proof|resist)|uso (diario |gastronómico )?inten(sivo|so)|heavy (daily |restaurant |24\/7 )?use|tapas grandes|large (table)?tops/i,
  'plazos': /en el día\b|same[- ]day|en el momento|on the spot|plazos ajustados|tight deadlines|reposición rápida|(quick|fast) (restock|replacement)|entrega inmediata/i,
  'tipo de factura': /factura A\b|factura A y B|invoice/i,
};

export const LOGO_FILE = /(ypf|mcdonald|bur(ger|guer)|shell|sandro)[\w-]*\.(png|jpe?g|webp|avif|svg)/i;
