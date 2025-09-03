import { Alumno } from "../../dto/alumno";
import { Grado } from "../../enum/grado-enum";

export interface IGrupo extends Document {
    claveGrupo: string;
    horasTotales: number;
    grado: Grado;
    grupo: string;
    listaAlumnos: Alumno[];

}