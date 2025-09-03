
import { Materia } from "./materia";

export class Alumno{

        private matricula: string;
        private nombre: string;
        private apellido: string;
        private fechaNacimiento: Date;
        private materias: Materia[] = [];
    
    


    constructor(matricula: string, nombre: string, apellido: string, fechaNacimiento: Date) {
        this.matricula = matricula;
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
    }

    public getMatricula(): string {
        return this.matricula;
    }
    public setMatricula(value: string) {
        this.matricula = value;
    } 
    
    public getNombre() : string {
        return this.nombre;
    }
    public setNombre(nombre : string) {
        this.nombre = nombre;
    }

    public getApellido(): string {
        return this.apellido;
    }
    public setApellido(value: string) {
        this.apellido = value;
    }

    public getFechaNacimiento(): Date {
        return this.fechaNacimiento;
    }
    public setFechaNacimiento(value: Date) {
        this.fechaNacimiento = value;
    }

    public getMaterias(): Materia[] {
        return this.materias;
    }
    public setMaterias(value: Materia[]) {
        this.materias = value;
    }

    public agregarMaterias(materia: Materia): boolean{
        if(this.materias.push(materia)){
            console.log('Materia registrada')
            return true;
        }else{
            console.log('Materia no registrada')
            return false;
        }

    }

    public listarMaterias(): Materia[]{
        for(var i =0; i < this.materias.length; i++){
            console.log(this.materias[i]);
        }
        return this.materias;
    }

    public calcularPromedio(grado: number): number{ //cambiar el retorno por Alumno
        var acumulador = 0.0;
        var numeroMaterias = 0;
        var promedio;
        
        for(var i = 0; i < this.materias.length; i++){
            if(this.materias[i].getGrado() === grado){
                acumulador += this.materias[i].getCalificacion();
                numeroMaterias++;
            }
        }

        promedio = acumulador / numeroMaterias;
        console.log('El promedio del alumno es: ' + promedio);
        return promedio;
    }

    public promedioGeneral(): number{

        var materias = this.materias.length;
        var promedio = 0;
        var sumatoria = 0;

        this.listarMaterias();
        
        for (let index = 0; index < this.materias.length; index++) {
            
            sumatoria += this.materias[index].getCalificacion();

        }

        promedio = sumatoria / materias;

        // console.log('El promedio del alumno es: ' + promedio);
        return promedio;

    }


}