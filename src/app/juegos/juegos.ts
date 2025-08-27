import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-juegos',
  imports: [],
  templateUrl: './juegos.html',
  styleUrl: './juegos.css'
})
export class Juegos {

  @Input() name : string = '';
  @Output() AgregarFavorito = new EventEmitter<string>();

  fav(nombre: string){
    this.AgregarFavorito.emit(nombre)
  }

  juegos = [
    {
      id : 1,
      nombre : 'The Last Of Us'
    },
    {
      id : 2,
      nombre : 'Silent Hill 2 Remake'
    }
  ]
}
