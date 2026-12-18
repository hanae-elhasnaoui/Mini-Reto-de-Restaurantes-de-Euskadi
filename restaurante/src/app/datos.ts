import { Restaurante } from './restaurante';


// ==================== NORMALIZAR TEXTO ====================

// Quitamos los espacios y pasamos el texto a minusculas
export function normalizar(texto: string): string {

  return texto.trim().toLowerCase();

}


// ==================== TERRITORIO ====================

// Comprobamos a que territorio pertenece el restaurante
export function territorio(r: Restaurante): string {

  const valor = normalizar(r.territory || '');

  if (valor.includes('bizkaia')) {
    return 'Bizkaia';
  }

  if (valor.includes('gipuzkoa')) {
    return 'Gipuzkoa';
  }

  if (valor.includes('araba')) {
    return 'Araba/Álava';
  }

  return '';

}


// ==================== MUNICIPIO ====================

// Buscamos el municipio o la localidad del restaurante
export function municipio(r: Restaurante): string {

  if (r.municipality) {
    return r.municipality.trim();
  }

  if (r.locality) {
    return r.locality.trim();
  }

  return '';

}


// ==================== TIPO DE RESTAURANTE ====================

// Obtenemos el tipo de restaurante
export function tipo(r: Restaurante): string {

  const valor = (r.restorationType || '').trim();

  // Corregimos el nombre de las sidrerias
  if (normalizar(valor) === 'sidreria') {
    return 'Sidrería';
  }

  return valor;

}


// ==================== OPCIONES DE LOS FILTROS ====================

// Quitamos los valores repetidos y ordenamos la lista
export function opciones(valores: string[]): string[] {

  const unicos: string[] = [];
  const claves: string[] = [];

  for (const valor of valores) {

    const clave = normalizar(valor);

    // Si el valor no esta repetido lo guardamos
    if (valor && !claves.includes(clave)) {

      claves.push(clave);
      unicos.push(valor);

    }

  }

  return unicos.sort();

}


// ==================== PAGINA WEB ====================

// Preparamos el enlace de la pagina web
export function urlWeb(r: Restaurante): string {

  const web = (r.web || '').trim();

  // Si empieza por www anadimos https
  if (web.startsWith('www.')) {
    return 'https://' + web;
  }

  // Si el enlace ya esta completo lo devolvemos
  if (web.startsWith('https://') || web.startsWith('http://')) {
    return web;
  }

  return '';

}


// ==================== GOOGLE MAPS ====================

// Creamos el enlace con las coordenadas del restaurante
export function urlMapa(r: Restaurante): string {

  // Si no tenemos coordenadas no mostramos el enlace
  if (!r.latwgs84 || !r.lonwgs84) {
    return '';
  }

  const latitud = r.latwgs84;
  const longitud = r.lonwgs84;

  const url = 'https://www.google.com/maps/search/?api=1&query=';

  return url + latitud + ',' + longitud;

}