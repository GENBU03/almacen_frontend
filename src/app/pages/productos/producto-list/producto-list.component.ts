import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../../../services/producto.service';
import { CategoriaService } from '../../../services/categoria.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

declare var bootstrap: any;

interface Categoria {
  idCategorias: number;
  nombre: string;
  estado: number;
}

interface Producto {
  id: number;
  codigo: string;
  nombre: string;
  marca: string;
  modelo: string;
  manejaSerie: number;
  stock: number;
  fechaIngreso: string;
  estado: number;
  categoria?: Categoria;
}

@Component({
  selector: 'app-producto-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './producto-list.component.html',
  styleUrls: ['./producto-list.component.css']
})
export class ProductoListComponent implements OnInit {

  productos: Producto[] = [];
  categorias: Categoria[] = [];
  cargando: boolean = true;

  productoForm!: FormGroup;
  modal: any;
  productoEditandoId: number | null = null;

  constructor(
    private productoService: ProductoService,
    private categoriaService: CategoriaService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.inicializarFormulario();
    this.escucharCambioCategoria();
    this.cargarProductos();
    this.cargarCategorias();
  }

  inicializarFormulario(): void {
    this.productoForm = this.fb.group({
      codigo: ['', Validators.required],
      nombre: ['', Validators.required],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      manejaSerie: [null, Validators.required],
      stock: [null, Validators.required],
      fechaIngreso: ['', Validators.required],
      estado: [null, Validators.required],
      categoria_id: [null, Validators.required]
    });
  }

  cargarProductos(): void {
    this.cargando = true;

    this.productoService.listar().subscribe({
      next: (data: Producto[]) => {
        this.productos = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error("❌ ERROR:", err);
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  cargarCategorias(): void {
    this.categoriaService.listar().subscribe((data: Categoria[]) => {
      this.categorias = data.filter(cat => cat.estado === 1);
    });
  }

  eliminarProducto(id: number) {

    if (!confirm('¿Estás seguro?')) return;

    this.productoService.eliminar(id).subscribe(() => {
      this.cargarProductos();
    });
  }

  abrirModal(): void {
    this.productoEditandoId = null;

    const modalElement = document.getElementById('productoModal');
    this.modal = new bootstrap.Modal(modalElement);

    this.productoForm.reset({
      manejaSerie: null,
      stock: null,
      estado: null
    });

    this.modal.show();
  }

  cerrarModal(): void {
    if (this.modal) {
      this.modal.hide();
    }
  }

  guardarProducto(): void {

    if (this.productoForm.invalid) return;

    const form = this.productoForm.value;

    const productoEnviar = {
      codigo: form.codigo,
      nombre: form.nombre,
      marca: form.marca,
      modelo: form.modelo,
      manejaSerie: form.manejaSerie,
      stock: form.stock,
      fechaIngreso: form.fechaIngreso,
      estado: form.estado,
      categoria: {
        idCategorias: form.categoria_id
      }
    };

    if (this.productoEditandoId !== null) {

      this.productoService.actualizar(this.productoEditandoId, productoEnviar)
      .subscribe({
        next: (productoActualizado: Producto) => {

          const index = this.productos.findIndex(p => p.id === this.productoEditandoId);

          if (index !== -1) {
            this.productos[index] = productoActualizado;
          }

          this.productoEditandoId = null;

          this.productoForm.reset({
            manejaSerie: 0,
            stock: 0,
            estado: 1
          });

          this.cerrarModal();
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          console.error("❌ Error al actualizar:", err);
        }
      });

    } else {

      this.productoService.guardar(productoEnviar).subscribe({
        next: (nuevoProducto: Producto) => {

          this.productos.push(nuevoProducto);

          this.productoForm.reset({
            manejaSerie: null,
            stock: null,
            estado: null
          });

          this.cerrarModal();
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          console.error("❌ Error al guardar:", err);
        }
      });

    }

  }

  editarProducto(id: number): void {

    const producto = this.productos.find(p => p.id === id);
    if (!producto) return;

    this.productoEditandoId = id;

    this.productoForm.patchValue({
      codigo: producto.codigo,
      nombre: producto.nombre,
      marca: producto.marca,
      modelo: producto.modelo,
      manejaSerie: Number(producto.manejaSerie),
      stock: producto.stock,
      fechaIngreso: producto.fechaIngreso,
      estado: Number(producto.estado),
      categoria_id: producto.categoria?.idCategorias
    });

    const modalElement = document.getElementById('productoModal');
    this.modal = new bootstrap.Modal(modalElement);
    this.modal.show();
  }

  escucharCambioCategoria(): void {

    this.productoForm.get('categoria_id')?.valueChanges
    .subscribe((categoriaId: number | null) => {

      if (this.productoEditandoId !== null) return;
      if (!categoriaId) return;

      this.productoService.generarCodigo(categoriaId)
      .subscribe({
        next: (codigo: string) => {

          this.productoForm.patchValue({
            codigo: codigo
          });

        },
        error: (err: any) => {
          console.error("❌ Error generando código:", err);
        }
      });

    });

  }
  trackByProducto(index: number, producto: any): number {
    return producto.id;
  }

}