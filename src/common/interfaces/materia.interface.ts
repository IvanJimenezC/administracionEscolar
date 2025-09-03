import { Grado } from "../../enum/grado-enum";
import { NombreMaterias } from "../../enum/materias-enum";

export interface IMateria extends Document{

        id: string;
        nombre: NombreMaterias;
        calificacion: number;
        grado: Grado;
}