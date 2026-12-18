import { Restaurante } from './restaurante';

// Convertir texto a minúsculas
export function normalizar(texto: string): string {
  return texto.trim().toLowerCase();
}

// Unificar los nombres de los territorios
export function territorio(r: Restaurante): string {
  const valor = normalizar(r.territory || '');

  if (valor.includes('bizkaia')) return 'Bizkaia';
  if (valor.includes('gipuzkoa')) return 'Gipuzkoa';
  if (valor.includes('araba')) return 'Araba/Álava';

  return '';
}

// Obtener el municipio
export function municipio(r: Restaurante): string {
  return (r.municipality || r.locality || '').trim();
}

// Obtener el tipo de restaurante
export function tipo(r: Restaurante): string {
  const valor = (r.restorationType || '').trim();

  if (normalizar(valor) === 'sidreria') return 'Sidrería';

  return valor;
}

// Eliminar duplicados y ordenar
export function opciones(valores: string[]): string[] {
  const claves = new Set<string>();
  const unicos: string[] = [];

  for (const valor of valores) {
    if (valor && !claves.has(normalizar(valor))) {
      claves.add(normalizar(valor));
      unicos.push(valor);
    }
  }

  return unicos.sort((a, b) => a.localeCompare(b));
}

// Obtener la página web
export function urlWeb(r: Restaurante): string {
  const web = (r.web || '').trim();

  if (web.startsWith('www.')) {
    return 'https://' + web;
  }

  if (web.startsWith('https://') || web.startsWith('http://')) {
    return web;
  }

  return '';
}

// Obtener la ubicación en Google Maps
export function urlMapa(r: Restaurante): string {
  if (!r.latwgs84 || !r.lonwgs84) {
    return '';
  }

  return 'https://www.google.com/maps/search/?api=1&query='
    + r.latwgs84 + ',' + r.lonwgs84;
}