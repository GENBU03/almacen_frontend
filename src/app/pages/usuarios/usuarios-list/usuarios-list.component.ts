import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuariosService } from '../../../services/usuarios.service';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

declare var bootstrap:any;

@Component({
  selector: 'app-usuarios-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuarios-list.component.html',
  styleUrls: ['./usuarios-list.component.css']
})
export class UsuariosListComponent implements OnInit {

  usuarios:any[]=[];
  cargando=true;

  usuarioForm!:FormGroup;
  modal:any;

  usuarioEditandoId:number|null=null;

  constructor(
    private usuariosService:UsuariosService,
    private fb:FormBuilder,
    private cdr:ChangeDetectorRef
  ){}

  ngOnInit(): void {
    this.inicializarFormulario();
    this.cargarUsuarios();
  }

  inicializarFormulario(){
    this.usuarioForm=this.fb.group({
      nombre:['',Validators.required],
      username:['',Validators.required],
      password:[''],
      correo:['',[Validators.required,Validators.email]],
      estado:[1],
      rol:[1]
    });
  }

  cargarUsuarios(){

    this.usuariosService.listar().subscribe({

      next:(data)=>{
        this.usuarios=data;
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

    this.usuarioEditandoId=null;

    const modalElement=document.getElementById('usuarioModal');

    this.modal=new bootstrap.Modal(modalElement);

    this.usuarioForm.reset({
      estado:1,
      rol:1
    });

    this.modal.show();

  }

  cerrarModal(){

    if(this.modal){
      this.modal.hide();
    }

  }

  guardarUsuario(){

    if(this.usuarioForm.invalid) return;

    const form=this.usuarioForm.value;

    const usuarioEnviar={
      nombre:form.nombre,
      username:form.username,
      password:form.password,
      correo:form.correo,
      estado:form.estado,
      rol:{ idRoles: form.rol }
    };

    if(this.usuarioEditandoId!==null){

      this.usuariosService.actualizar(this.usuarioEditandoId,usuarioEnviar)
      .subscribe(()=>{

        this.cargarUsuarios();
        this.cerrarModal();

      });

    }else{

      this.usuariosService.guardar(usuarioEnviar)
      .subscribe(()=>{

        this.cargarUsuarios();
        this.cerrarModal();

      });

    }

  }

  editarUsuario(id:number){

    const usuario=this.usuarios.find(u=>u.idUsuarios===id);

    if(!usuario) return;

    this.usuarioEditandoId=id;

    this.usuarioForm.patchValue({
      nombre:usuario.nombre,
      username:usuario.username,
      correo:usuario.correo,
      estado:usuario.estado,
      rol:usuario.rol?.idRoles
    });

    const modalElement=document.getElementById('usuarioModal');
    this.modal=new bootstrap.Modal(modalElement);

    this.modal.show();

  }

  eliminarUsuario(id:number){

    if(!confirm("¿Eliminar usuario?")) return;

    this.usuariosService.eliminar(id).subscribe(()=>{
      this.cargarUsuarios();
    });

  }

  trackByUsuario(index:number,usuario:any){
    return usuario.idUsuarios;
  }

}