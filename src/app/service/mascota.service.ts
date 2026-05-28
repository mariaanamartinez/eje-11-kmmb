import { Injectable } from '@angular/core';
import { MascotaModel } from '../models/mascota.model';

@Injectable({
  providedIn: 'root',
})
export class MascotaService {
  mascotas: MascotaModel[] = [];
  idContador = 0;

  constructor() {
    this.mascotas = [
      { id: 1, nombre: 'Pluto', edad: 123 },
      { id: 2, nombre: 'alfonso', edad: 732 },
    ];

    this.idContador = 2;
  }

  save(nuevaMascota: MascotaModel) {
    nuevaMascota.id = this.idContador++;
    this.mascotas.push(nuevaMascota);
  }

  findAll() {
    return this.mascotas;
  }

  delete(id:number){
    this.mascotas= this.mascotas.filter((mascota)=>mascota.id!=id);
  }

  //update(mascotaUpdate:MascotaModel){
    //const indiceActualizar = this.mascotas.findIndex((mascota)=>mascota.id)
    //this.mascotas.at(indiceActualizar) 

  //}


  update(mascotaUpdate: MascotaModel){
    const indiceActualizar = this.mascotas.findIndex(
        (mascota) => mascota.id === mascotaUpdate.id 
    );
    
    if(indiceActualizar !== -1) {
        this.mascotas[indiceActualizar] = mascotaUpdate;  
    }
}


}
