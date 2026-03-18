import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovimientoService } from '../../../services/movimiento.service';
import { ProductoService } from '../../../services/producto.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

declare var bootstrap:any;

@Component({
selector:'app-movimiento-list',
standalone:true,
imports:[CommonModule,ReactiveFormsModule],
templateUrl:'./movimiento-list.component.html',
styleUrls:['./movimiento-list.component.css']
})
export class MovimientoListComponent implements OnInit{

movimientos:any[]=[];
productos:any[]=[];

cargando=true;

movimientoForm!:FormGroup;

modal:any;

movimientoEditandoId:number|null=null;

constructor(
private movimientoService:MovimientoService,
private productoService:ProductoService,
private fb:FormBuilder,
private cdr:ChangeDetectorRef
){}

ngOnInit():void{

this.inicializarFormulario();
this.cargarMovimientos();
this.cargarProductos();

}

inicializarFormulario(){

this.movimientoForm=this.fb.group({

tipo:['',Validators.required],
cantidad:['',Validators.required],
motivo:['',Validators.required],
producto_id:[null,Validators.required]

});

}

cargarMovimientos(){

this.movimientoService.listar().subscribe({

next:(data)=>{
this.movimientos=data;
this.cargando=false;
this.cdr.detectChanges();
},

error:(err)=>{
console.error(err);
this.cargando=false;
}

});

}

cargarProductos(){

this.productoService.listar().subscribe(data=>{
this.productos=data;
});

}

abrirModal(){

this.movimientoEditandoId=null;

const modalElement=document.getElementById('movimientoModal');

this.modal=new bootstrap.Modal(modalElement);

this.movimientoForm.reset();

this.modal.show();

}

cerrarModal(){

if(this.modal){
this.modal.hide();
}

}

guardarMovimiento(){

if(this.movimientoForm.invalid) return;

const form=this.movimientoForm.value;

const movimientoEnviar={

tipo:form.tipo,
cantidad:form.cantidad,
motivo:form.motivo,

producto:{
id:form.producto_id
},

usuario:{
idUsuarios:1
}

};

if(this.movimientoEditandoId!==null){

this.movimientoService.actualizar(this.movimientoEditandoId,movimientoEnviar)
.subscribe(()=>{

this.cargarMovimientos();
this.cerrarModal();

});

}else{

this.movimientoService.guardar(movimientoEnviar)
.subscribe(()=>{

this.cargarMovimientos();
this.cerrarModal();

});

}

}

editarMovimiento(id:number){

const mov=this.movimientos.find(m=>m.idMovimientos===id);

if(!mov) return;

this.movimientoEditandoId=id;

this.movimientoForm.patchValue({

tipo:mov.tipo,
cantidad:mov.cantidad,
motivo:mov.motivo,
producto_id:mov.producto?.id

});

const modalElement=document.getElementById('movimientoModal');
this.modal=new bootstrap.Modal(modalElement);

this.modal.show();

}

eliminarMovimiento(id:number){

if(!confirm("¿Eliminar movimiento?")) return;

this.movimientoService.eliminar(id).subscribe(()=>{
this.cargarMovimientos();
});

}

trackByMovimiento(index:number,mov:any){
return mov.idMovimientos;
}

}