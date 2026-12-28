import { Component } from '@angular/core';
import { Curso } from '../curso';
import { TarjetaCurso } from '../tarjeta-curso/tarjeta-curso';
import { FormularioCurso } from '../formulario-curso/formulario-curso';

@Component({
  selector: 'app-lista-cursos',
  imports: [TarjetaCurso,FormularioCurso],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css',
})
export class ListaCursos {
  siguienteId = 7;
  cursos: Curso[] = [
    { id: 1, nombre: 'Guitarra', docente: 'Carlos Mena', cupos: 5, icono: '🎸' },
    { id: 2, nombre: 'Piano', docente: 'Lucía Torres', cupos: 7, icono: '🎹' },
    { id: 3, nombre: 'Batería', docente: 'Diego Paredes', cupos: 0, icono: '🥁' },
    { id: 4, nombre: 'Violín', docente: 'Elena Ruiz', cupos: 4, icono: '🎻' },
    { id: 5, nombre: 'Trompeta', docente: 'Marco Salas', cupos: 3, icono: '🎺' },
    { id: 6, nombre: 'Canto', docente: 'Paula Vega', cupos: 8, icono: '🎤' },
  ];

    agregarCurso(curso: Curso) {
    curso.id = this.siguienteId;
    this.siguienteId++;
    this.cursos.push(curso);
  }

  eliminarCurso(id: number) {
    this.cursos = this.cursos.filter((curso) => curso.id !== id);
  }
}