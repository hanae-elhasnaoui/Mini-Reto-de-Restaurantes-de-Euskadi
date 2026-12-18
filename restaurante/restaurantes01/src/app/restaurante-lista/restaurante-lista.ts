import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';

import { Restaurante } from '../restaurante';
import { Restaurantes } from '../restaurantes';
import { municipio, normalizar, opciones, territorio, tipo } from '../datos';

@Component({
  selector: 'app-restaurante-lista',
  imports: [RouterLink, FormsModule, NgxPaginationModule],
  templateUrl: './restaurante-lista.html',
  styleUrl: './restaurante-lista.css'
})
export class RestauranteLista implements OnInit {

  constructor(
    private servicio: Restaurantes,
    private router: Router
  ) {}

  // Datos y filtros
  restaurantes = signal<Restaurante[]>([]);

  cargando = signal(true);
  error = signal('');

  busqueda = signal('');
  territorioElegido = signal('');
  municipioElegido = signal('');
  tipoElegido = signal('');
  orden = signal('original');

  pagina = signal(1);
  porPagina = 10;

  municipio = municipio;
  territorio = territorio;
  tipo = tipo;

  private claveFiltros = 'mesa-euskadi-filtros';

  // Obtener territorios y tipos sin duplicados
  territorios = computed(() =>
    opciones(this.restaurantes().map(territorio))
  );

  tipos = computed(() =>
    opciones(this.restaurantes().map(tipo))
  );

  // Filtrar por territorio
  porTerritorio = computed(() => {
    return this.restaurantes().filter(r =>
      this.territorioElegido() === '' ||
      territorio(r) === this.territorioElegido()
    );
  });

  // Municipios del territorio seleccionado
  municipios = computed(() =>
    opciones(this.porTerritorio().map(municipio))
  );

  // Aplicar todos los filtros
  filtrados = computed(() => {

    const texto = normalizar(this.busqueda());
    const elegido = normalizar(this.municipioElegido());

    const lista = this.porTerritorio().filter(r => {

      const nombreMunicipio = normalizar(municipio(r));

      return nombreMunicipio.includes(texto)
        && (elegido === '' || nombreMunicipio === elegido)
        && (this.tipoElegido() === '' || tipo(r) === this.tipoElegido());

    });

    // Ordenar por nombre
    if (this.orden() === 'az') {
      lista.sort((a, b) =>
        a.documentName.localeCompare(b.documentName)
      );
    }

    if (this.orden() === 'za') {
      lista.sort((a, b) =>
        b.documentName.localeCompare(a.documentName)
      );
    }

    return lista;
  });

  // Información de paginación
  totalPaginas = computed(() =>
    Math.max(1, Math.ceil(this.filtrados().length / this.porPagina))
  );

  inicioVisible = computed(() =>
    this.filtrados().length === 0
      ? 0
      : (this.pagina() - 1) * this.porPagina + 1
  );

  finVisible = computed(() =>
    Math.min(
      this.pagina() * this.porPagina,
      this.filtrados().length
    )
  );

  // Cargar datos al iniciar
  ngOnInit(): void {
    this.recuperarFiltros();
    this.cargar();
  }

  cargar(): void {

    this.cargando.set(true);
    this.error.set('');

    this.servicio.todos().subscribe({

      next: lista => {

        this.restaurantes.set(lista);

        console.log('Restaurantes cargados:', lista.length);
        console.log(lista);

        if (!this.territorios().includes(this.territorioElegido())) {
          this.territorioElegido.set('');
        }

        if (!this.municipios().includes(this.municipioElegido())) {
          this.municipioElegido.set('');
        }

        if (!this.tipos().includes(this.tipoElegido())) {
          this.tipoElegido.set('');
        }

        if (this.pagina() > this.totalPaginas()) {
          this.pagina.set(1);
        }

        this.cargando.set(false);
      },

      error: () => {
        this.error.set('No se pudo conectar con json-server.');
        this.cargando.set(false);
      }

    });
  }

  // Cambiar filtros
  cambiarBusqueda(valor: string): void {
    this.busqueda.set(valor);
    this.reiniciarPagina();
  }

  cambiarTerritorio(valor: string): void {
    this.territorioElegido.set(valor);
    this.municipioElegido.set('');
    this.reiniciarPagina();
  }

  cambiarMunicipio(valor: string): void {
    this.municipioElegido.set(valor);
    this.reiniciarPagina();
  }

  cambiarTipo(valor: string): void {
    this.tipoElegido.set(valor);
    this.reiniciarPagina();
  }

  cambiarOrden(valor: string): void {
    this.orden.set(valor);
    this.reiniciarPagina();
  }

  cambiarPagina(nueva: number): void {
    this.pagina.set(nueva);
    this.guardarFiltros();
  }

  private reiniciarPagina(): void {
    this.pagina.set(1);
    this.guardarFiltros();
  }

  // Limpiar todos los filtros
  limpiar(): void {
    this.busqueda.set('');
    this.territorioElegido.set('');
    this.municipioElegido.set('');
    this.tipoElegido.set('');
    this.orden.set('original');

    this.reiniciarPagina();
  }

  // Elegir un restaurante al azar
  aleatorio(): void {

    const lista = this.porTerritorio();

    if (lista.length === 0) return;

    const indice = Math.floor(Math.random() * lista.length);

    this.router.navigate(['/detalle', lista[indice].id]);
  }

  // Guardar filtros en localStorage
  private guardarFiltros(): void {

    const filtros = {
      busqueda: this.busqueda(),
      territorio: this.territorioElegido(),
      municipio: this.municipioElegido(),
      tipo: this.tipoElegido(),
      orden: this.orden(),
      pagina: this.pagina()
    };

    try {
      localStorage.setItem(
        this.claveFiltros,
        JSON.stringify(filtros)
      );
    } catch {
      console.log('No se pudieron guardar los filtros');
    }
  }

  // Recuperar filtros guardados
  private recuperarFiltros(): void {

    try {

      const datos = localStorage.getItem(this.claveFiltros);

      if (datos) {

        const filtros = JSON.parse(datos);

        this.busqueda.set(filtros.busqueda || '');
        this.territorioElegido.set(filtros.territorio || '');
        this.municipioElegido.set(filtros.municipio || '');
        this.tipoElegido.set(filtros.tipo || '');
        this.orden.set(filtros.orden || 'original');
        this.pagina.set(filtros.pagina || 1);

      }

    } catch {
      console.log('No se pudieron recuperar los filtros');
    }
  }
}