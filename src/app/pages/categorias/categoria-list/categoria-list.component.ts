import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoriaService } from '../../../services/categoria.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-categoria-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categoria-list.component.html',
  styleUrls: ['./categoria-list.component.css']
})
export class CategoriaListComponent implements OnInit {

  categorias: any[] = [];
  cargando = true;

  categoriaForm!: FormGroup;
  modal: any;
  categoriaEditandoId: number | null = null;

  constructor(
    private categoriaService: CategoriaService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.inicializarFormulario();
    this.cargarCategorias();
  }

  inicializarFormulario() {
    this.categoriaForm = this.fb.group({
      nombre: ['', Validators.required],
      prefijo: ['', [Validators.required, Validators.maxLength(5)]],
      estado: [1, Validators.required]
    });
  }

  cargarCategorias() {
    this.cargando = true;

    this.categoriaService.listar().subscribe({
      next: (data) => {
        this.categorias = data;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("❌ Error:", err);
        this.cargando = false;
      }
    });
  }

  abrirModal() {
    this.categoriaEditandoId = null;
    this.categoriaForm.reset({ estado: 1 });

    const modalElement = document.getElementById('categoriaModal');
    this.modal = new bootstrap.Modal(modalElement);
    this.modal.show();
  }

  cerrarModal() {
    if (this.modal) this.modal.hide();
  }

  guardarCategoria() {

    if (this.categoriaForm.invalid) return;

    const categoria = this.categoriaForm.value;

    if (this.categoriaEditandoId !== null) {

      this.categoriaService.actualizar(this.categoriaEditandoId, categoria)
        .subscribe(() => {
          this.cargarCategorias();
          this.cerrarModal();
        });

    } else {

      this.categoriaService.guardar(categoria)
        .subscribe(() => {
          this.cargarCategorias();
          this.cerrarModal();
        });
    }
  }

  editarCategoria(categoria: any) {

    this.categoriaEditandoId = categoria.idCategorias;
  
    this.categoriaForm.patchValue({
      nombre: categoria.nombre,
      prefijo: categoria.prefijo,
      estado: categoria.estado
    });
  
    const modalElement = document.getElementById('categoriaModal');
    this.modal = new bootstrap.Modal(modalElement);
    this.modal.show();
  }

  eliminarCategoria(id: number) {

    if (!confirm('¿Estás seguro?')) return;

    this.categoriaService.eliminar(id).subscribe(() => {
      this.cargarCategorias();
    });
  }
}