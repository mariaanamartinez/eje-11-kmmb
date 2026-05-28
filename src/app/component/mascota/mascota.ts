import { Component, OnInit } from '@angular/core';
import { MascotaService } from '../../service/mascota.service';
import { MascotaModel } from '../../models/mascota.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mascota',
  imports: [FormsModule],
  templateUrl: './mascota.html',
  styleUrl: './mascota.css',
})
export class Mascota implements OnInit{

  //requerimos el listado de las mascotas

  mascotas:MascotaModel[]=[];

  //una mascota para trabajar para el registro

  mascota: MascotaModel = {
    id:0,
    nombre:"",
    edad : 0
  }

  //saber si estamos en edicion o guardar la mascota
  
  enEdicion =false;
  
  //Como inyectamos el servicio de Mascota Service

  constructor(private mascotaService:MascotaService){

  }
  ngOnInit(): void {
    this.listar();
  }

  listar(){
    this.mascotas=this.mascotaService.findAll();       
  }

  guardar(){
    //guardamos una mascota nueva con el servicio
    //const mascotaNueva:MascotaModel={
    //  id:this.mascota.id,
    //  nombre:this.mascota.nombre,
    //  edad:this.mascota.edad
    //}
    //this.mascotaService.save(mascotaNueva);

    if(this.enEdicion){

      this.enEdicion = false;
      this.mascotaService.update(this.mascota);
    }else{
      this.mascotaService.save({
      ...this.mascota   
    });

    }

    

    this.limpiar();
    this.cargarMascotas();

  }

  actualizar(mascotaActualizar:MascotaModel){
    this.mascota={ ...mascotaActualizar};
    this.enEdicion=true;

  }

  eliminar(id:number){
    this.mascotaService.delete(id);
    this.listar();
  }

  limpiar(){
    this.mascota={
      id:0,
      nombre: '',
      edad:0
    }
  }

  cargarMascotas() {
    this.mascotas = this.mascotaService.findAll(); 
}



}
