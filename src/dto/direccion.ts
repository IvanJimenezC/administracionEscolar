import { Grupo } from "./grupo";
import { Alumno } from "./alumno";
import { Grado } from "../enum/grado-enum";

export class Direccion {
    private clave: string;
    private nombre: string;
    private grupos: Grupo[] = [];

    /**
     *
     */
    constructor(clave: string, nombre: string) {

        this.clave = clave;
        this.nombre = nombre;

    }

    public agregarGrupo(grupo: Grupo) {
        this.grupos.push(grupo);
    }

    public promedioPorGrupo(): { grado: Grado; grupo: string; promedio: number }[] {
    return this.grupos.map((grupo) => ({
    //   claveGrupo: grupo["claveGrupo"], // uso index para acceder porque es private
      grado: grupo["grado"],
      grupo: grupo["grupo"],
      promedio: grupo.promedioPorGrupo(),
    }));
  }




}