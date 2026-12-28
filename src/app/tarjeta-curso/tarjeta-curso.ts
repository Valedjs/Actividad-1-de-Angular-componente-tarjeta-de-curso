import { Component, Input } from '@angular/core';
import { Curso } from '../curso';

@Component({
  selector: 'app-tarjeta-curso',
  imports: [],
  templateUrl: './tarjeta-curso.html',
  styleUrl: './tarjeta-curso.css',
})
export class TarjetaCurso {
  @Input() curso!: Curso;

  inscribirse() {
    if (this.curso.cupos > 0) {
      this.curso.cupos--;
    }
  }
}