import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Curso } from '../curso';

@Component({
  selector: 'app-formulario-curso',
  imports: [FormsModule],
  templateUrl: './formulario-curso.html',
  styleUrl: './formulario-curso.css',
})
export class FormularioCurso {
  @Output() guardar = new EventEmitter<Curso>();

  nombre = '';
  docente = '';
  cupos = 0;

  datosValidos() {
    return this.nombre.trim() !== '' && this.docente.trim() !== '' && this.cupos >= 1;
  }

  enviar() {
    if (this.datosValidos()) {
      this.guardar.emit({
        id: 0,
        nombre: this.nombre,
        docente: this.docente,
        cupos: this.cupos,
        icono: '🎵',
      });

      this.nombre = '';
      this.docente = '';
      this.cupos = 0;
    }
  }
}