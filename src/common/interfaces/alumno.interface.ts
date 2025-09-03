import { Materia } from "../../dto/materia";

export interface IAlumno extends Document {
  matricula: string;
  nombre: string;
  apellido: string;
  fechaNacimiento: Date;
  materias: Materia[];

}
