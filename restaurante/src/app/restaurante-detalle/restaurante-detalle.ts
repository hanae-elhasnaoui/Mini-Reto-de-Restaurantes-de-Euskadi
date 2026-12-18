import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Restaurante } from '../restaurante';
import { Restaurantes } from '../restaurantes';
import { municipio, territorio, tipo, urlMapa, urlWeb } from '../datos';

@Component({
  selector: 'app-restaurante-detalle',
  imports: [RouterLink],
  templateUrl: './restaurante-detalle.html',
  styleUrl: './restaurante-detalle.css'
})

export class RestauranteDetalle implements OnInit {

  // ==================== VARIABLES ====================

  restaurante = signal<Restaurante | undefined>(undefined);
  cargando = signal(true);
  error = signal('');


  // ==================== FUNCIONES DE DATOS ====================

  // Usamos las funciones del archivo datos para mostrar la informacion

  municipio = municipio;
  territorio = territorio;
  tipo = tipo;
  urlMapa = urlMapa;
  urlWeb = urlWeb;


  // ==================== CONSTRUCTOR ====================

  constructor(
    private ruta: ActivatedRoute,
    private servicio: Restaurantes
  ) {}


  // ==================== INICIO ====================

  ngOnInit(): void {

    this.cargarRestaurante();

  }


  // ==================== CARGAR RESTAURANTE ====================

  cargarRestaurante(): void {

    // Cogemos el id del restaurante de la URL
    const id = this.ruta.snapshot.paramMap.get('id');

    // Comprobamos que tenemos un id
    if (!id) {

      this.error.set('No se ha indicado un restaurante');
      this.cargando.set(false);
      return;

    }

    // Buscamos el restaurante en la API
    this.servicio.uno(id).subscribe({

      // Si todo va bien guardamos el restaurante
      next: (datos) => {

        this.restaurante.set(datos);
        this.cargando.set(false);

      },

      // Si algo falla mostramos un mensaje
      error: () => {

        this.error.set('No se pudo cargar el restaurante');
        this.cargando.set(false);

      }

    });

  }

}