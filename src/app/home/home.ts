import { Component } from '@angular/core';
import {Juegos} from '../juegos/juegos'

@Component({
  selector: 'app-home',
  imports: [Juegos],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  name = 'Marcelo'
  Logeado = false
  favorito : string = '';

  ObtenerFavorito(nombre : string){
    this.favorito = nombre;

  }

  saludar() {
    alert("Saludos!!!")
  }
}
