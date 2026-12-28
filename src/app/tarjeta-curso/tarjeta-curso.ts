import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Curso } from '../curso';

@Component({
  selector: 'app-tarjeta-curso',
  imports: [],
  templateUrl: './tarjeta-curso.html',
  styleUrl: './tarjeta-curso.css',
})
export class TarjetaCurso {
  @Input() curso!: Curso;
  @Output() eliminar = new EventEmitter<number>();


  inscribirse() {
    if (this.curso.cupos > 0) {
      this.curso.cupos--;
    }
  }
  avisarEliminar(){
    this.eliminar.emit(this.curso.id);
  }
}