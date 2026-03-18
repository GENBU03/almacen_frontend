import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UbicacionesService } from '../../../services/ubicaciones.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

declare var bootstrap:any;

@Component({
selector:'app-ubicacion-list',
standalone:true,
imports:[CommonModule,ReactiveFormsModule],
templateUrl:'./ubicaciones-list.component.html',
styleUrls:['./ubicaciones-list.component.css']
})
export class UbicacionListComponent implements OnInit{

ubicaciones:any[]=[];

cargando=true;

ubicacionForm!:FormGroup;

modal:any;

ubicacionEditandoId:number|null=null;

constructor(
private ubicacionService:UbicacionesService,
private fb:FormBuilder,
private cdr:ChangeDetectorRef
){}

ngOnInit():void{

this.inicializarFormulario();
this.cargarUbicaciones();

}

inicializarFormulario(){

this.ubicacionForm=this.fb.group({

nombre:['',Validators.required],
descripcion:[''],
estado:[1,Validators.required]

});

}

cargarUbicaciones(){

this.ubicacionService.listar().subscribe({

next:(data)=>{
this.ubicaciones=data;
this.cargando=false;
this.cdr.detectChanges();
},

error:(err)=>{
console.error(err);
this.cargando=false;
}

});

}

abrirModal(){

this.ubicacionEditandoId=null;

const modalElement=document.getElementById('ubicacionModal');

this.modal=new bootstrap.Modal(modalElement);

this.ubicacionForm.reset({
estado:1
});

this.modal.show();

}

cerrarModal(){

if(this.modal){
this.modal.hide();
}

}

guardarUbicacion(){

if(this.ubicacionForm.invalid) return;

const form=this.ubicacionForm.value;

const ubicacionEnviar={

nombre:form.nombre,
descripcion:form.descripcion,
estado:form.estado

};

if(this.ubicacionEditandoId!==null){

this.ubicacionService.actualizar(this.ubicacionEditandoId,ubicacionEnviar)
.subscribe(()=>{

this.cargarUbicaciones();
this.cerrarModal();

});

}else{

this.ubicacionService.guardar(ubicacionEnviar)
.subscribe(()=>{

this.cargarUbicaciones();
this.cerrarModal();

});

}

}

editarUbicacion(id:number){

const ubicacion=this.ubicaciones.find(u=>u.idUbicaciones===id);

if(!ubicacion) return;

this.ubicacionEditandoId=id;

this.ubicacionForm.patchValue({

nombre:ubicacion.nombre,
descripcion:ubicacion.descripcion,
estado:ubicacion.estado

});

const modalElement=document.getElementById('ubicacionModal');
this.modal=new bootstrap.Modal(modalElement);

this.modal.show();

}

eliminarUbicacion(id:number){

if(!confirm("¿Eliminar ubicación?")) return;

this.ubicacionService.eliminar(id).subscribe(()=>{
this.cargarUbicaciones();
});

}

trackByUbicacion(index:number,ubicacion:any){
return ubicacion.idUbicaciones;
}

}