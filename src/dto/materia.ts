import { NombreMaterias } from "../enum/materias-enum";

export class Materia {
    private id: string;
    private nombre: NombreMaterias;
    private calificacion: number;
    private grado: number;
    
    

    /**
     *
     */
    constructor(id: string, nombre: NombreMaterias, calificacion: number, grado: number) {

        this.id = id;
        this.nombre = nombre;
        this.calificacion = calificacion;
        this.grado = grado;
        

    }

    public getId(): string {
        return this.id;
    }
    public setId(id: string) {
        this.id = id;
    }

    public getNombre(): NombreMaterias {
        return this.nombre;
    }

    public setNombre(nombre: NombreMaterias){
        this.nombre = nombre;
    }

        public getCalificacion(): number {
        return this.calificacion;
    }
    public setCalificacion(value: number) {
        this.calificacion = value;
    }
    public getGrado(): number {
        return this.grado;
    }
    public setGrado(value: number) {
        this.grado = value;
    }

}
