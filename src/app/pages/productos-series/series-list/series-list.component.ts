import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeriesService } from '../../../services/series.service';
import { ProductoService } from '../../../services/producto.service';
import { UbicacionesService } from '../../../services/ubicaciones.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

declare var bootstrap: any;

@Component({
selector: 'app-series-list',
standalone: true,
imports: [CommonModule, ReactiveFormsModule],
templateUrl: './series-list.component.html',
styleUrls: ['./series-list.component.css']
})
export class SeriesListComponent implements OnInit {

series: any[] = [];
productos: any[] = [];
ubicaciones: any[] = [];

cargando: boolean = true;

serieForm!: FormGroup;
modal: any;
serieEditandoId: number | null = null;

constructor(
private seriesService: SeriesService,
private productoService: ProductoService,
 private ubicacionService: UbicacionesService,
private fb: FormBuilder,
private cdr: ChangeDetectorRef
) {}

ngOnInit(): void {
this.inicializarFormulario();
this.cargarSeries();
this.cargarProductos();
this.cargarUbicaciones();
}

inicializarFormulario(): void {

this.serieForm = this.fb.group({
numeroSerie: ['', Validators.required],
estado: ['', Validators.required],
producto_id: [null, Validators.required],
ubicacion_id: [null, Validators.required]
});

}

cargarSeries(): void {

this.seriesService.listar().subscribe({
next: (data) => {
this.series = data;
this.cargando = false;
this.cdr.detectChanges();
},
error: (err) => {
console.error(err);
this.cargando = false;
}
});

}

cargarProductos(): void {

this.productoService.listar().subscribe(data => {
this.productos = data.filter((p:any)=> p.manejaSerie === 1);
});

}

cargarUbicaciones(): void {

this.ubicacionService.listar().subscribe(data => {
this.ubicaciones = data;
});

}

eliminarSerie(id: number) {

if (!confirm("¿Eliminar serie?")) return;

this.seriesService.eliminar(id).subscribe(()=>{
this.cargarSeries();
});

}

abrirModal(): void {

this.serieEditandoId = null;

const modalElement = document.getElementById('serieModal');
this.modal = new bootstrap.Modal(modalElement);

this.serieForm.reset();

this.modal.show();

}

cerrarModal(): void {

if(this.modal){
this.modal.hide();
}

}

guardarSerie(): void {

if(this.serieForm.invalid) return;

const form = this.serieForm.value;

const serieEnviar = {

numeroSerie: form.numeroSerie,
estado: form.estado,

producto: {
id: form.producto_id
},

ubicaciones: {
idUbicaciones: form.ubicacion_id
}

};

if(this.serieEditandoId !== null){

this.seriesService.actualizar(this.serieEditandoId, serieEnviar)
.subscribe({
next: ()=>{
this.cargarSeries();
this.cerrarModal();
},
error:(err)=>{
console.error("Error actualizando:",err);
}
});

}else{

this.seriesService.guardar(serieEnviar)
.subscribe({
next: ()=>{
this.cargarSeries();
this.cerrarModal();
},
error:(err)=>{
console.error("Error guardando:",err);
}
});

}

}

editarSerie(id:number){

const serie = this.series.find(s => s.idSerie === id);

if(!serie) return;

this.serieEditandoId = id;

this.serieForm.patchValue({

numeroSerie: serie.numeroSerie,
estado: serie.estado,
producto_id: serie.producto?.id,
ubicacion_id: serie.ubicaciones?.idUbicaciones

});

const modalElement = document.getElementById('serieModal');
this.modal = new bootstrap.Modal(modalElement);
this.modal.show();

}   

trackBySerie(index:number, serie:any){
return serie.idSerie;
}

}