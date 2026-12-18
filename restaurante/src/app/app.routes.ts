import { Routes } from '@angular/router';
import { RestauranteLista } from './restaurante-lista/restaurante-lista';
import { RestauranteDetalle } from './restaurante-detalle/restaurante-detalle';

export const routes: Routes = [

  // ==================== PAGINA PRINCIPAL ====================

  // Mostramos la lista de restaurantes
  {
    path: '',
    component: RestauranteLista,
    title: 'Explorar | Mesa Euskadi'
  },


  // ==================== DETALLE ====================

  // Mostramos el restaurante segun su id
  {
    path: 'detalle/:id',
    component: RestauranteDetalle,
    title: 'Detalle | Mesa Euskadi'
  },


  // ==================== RUTA INCORRECTA ====================

  // Si la ruta no existe volvemos al inicio
  {
    path: '**',
    redirectTo: ''
  }

];