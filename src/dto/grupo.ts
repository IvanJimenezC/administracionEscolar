import { Grado } from "../enum/grado-enum";
import { Alumno } from "./alumno";

export class Grupo {
    private claveGrupo: string;

    private horasTotales: number;

    private grado: Grado;

    private grupo: string;

    public listaAlumnos: Alumno[] = [];

    /**
     *
     */
    constructor(claveGrupo: string, horasTotales: number, grado: Grado, grupo: string) {

        this.claveGrupo = claveGrupo;
        this.horasTotales = horasTotales;
        this.grado = grado;
        this.grupo = grupo;

    }

    public getGrado(): Grado{
        return this.grado;
    }

    public setGrado(grado: Grado){
        this.grado = grado;
    }
    
    public getGrupo(): string{
        return this.grupo;
    }

    public setGrupo(grupo: string){
        this.grupo = grupo;
    }

    public getClaveGrupo(): string {
        return this.claveGrupo;
    }
    public setClaveGrupo(value: string) {
        this.claveGrupo = value;
    }

    public getHorasTotales(): number {
        return this.horasTotales;
    }
    public setHorasTotales(value: number) {
        this.horasTotales = value;
    }


    public inscribirAlumnos(nuevoAlumno: Alumno): boolean {

        if (this.listaAlumnos.push(nuevoAlumno)) {
            console.log('El Alumno ha sido inscrito');
            return true;
        } else {
            console.log('Error en la inscripcion');
            return false;
        }
    }

    public mostrarAlumnos(): Alumno[] {

        console.log(
            'Grupo: ' + this.getClaveGrupo()

        )

        for (let index = 0; index < this.listaAlumnos.length; index++) {
            // console.log(this.listaAlumnos[index]);
        }
        return this.listaAlumnos;
    }

    public buscarAlumno(matricula: string): Alumno | undefined {

        for (let i = 0; i < this.listaAlumnos.length; i++) {
            if (this.listaAlumnos[i].getMatricula() === matricula) {
                console.log(this.listaAlumnos[i])
                return this.listaAlumnos[i];
            }
        }

        console.log('Alumno no encontrado...');
        return undefined;

    }

    public buscarPos(matricula: string): number {

        for (let i = 0; i < this.listaAlumnos.length; i++) {
            if (this.listaAlumnos[i].getMatricula() === matricula) {
                console.log(i);
                return i;
            }
        }

        return -1;
    }

    public actualizarAlumno(id: string, alumnoActualizado: Alumno): boolean {

        var posicionAlumno = this.buscarPos(id);

        if (posicionAlumno == -1) {
            console.log('No existe Alumno');
            return false;
        } else {
            this.listaAlumnos.splice(posicionAlumno, 1, alumnoActualizado);
            console.log('Los datos actualizados del alumno son: \n' +
                alumnoActualizado.getMatricula() + ' \n' +
                alumnoActualizado.getNombre() + ' ' +
                alumnoActualizado.getApellido() + ' \n' +
                alumnoActualizado.getFechaNacimiento()

            );
            return true;
        }
    }

    public bajaAlumno(id: string): boolean {
        var posicionAlumno = this.buscarPos(id);

        if (posicionAlumno == -1) {
            console.log('No existe Alumno');
            return false;
        } else {

            console.log('El alumno: ' +
                this.listaAlumnos[posicionAlumno].getNombre() + ' ' +
                this.listaAlumnos[posicionAlumno].getApellido() + ' ha sido dado de baja'
            );

            this.listaAlumnos.splice(posicionAlumno, 1);

            return true;
        }
    }

    public mejorPromedioGeneral(): Alumno {

        let idAlumno = 0;
        let promedioMayor = 0;


        for (let index = 0; index < this.listaAlumnos.length; index++) {

            if (this.listaAlumnos[index].promedioGeneral() > promedioMayor) {
                promedioMayor = this.listaAlumnos[index].promedioGeneral();
                idAlumno = index;
            }

        }

        console.log('el mejor promedio fue de: ' + this.listaAlumnos[idAlumno].getNombre());
        return this.listaAlumnos[idAlumno];

    }
// Alumno con mejor promedio en el grupo
    public mejorPromedioPorGrado(grado: number): Alumno {
        let promedioMayor = 0;
        let idArreglo = 0;

        for (let index = 0; index < this.listaAlumnos.length; index++) {

            // obtiene el promedio mayor de los alumnos
            if (this.listaAlumnos[index].calcularPromedio(grado) > promedioMayor) {

                promedioMayor = this.listaAlumnos[index].calcularPromedio(grado);

                idArreglo = index;

            }
        }

        console.log('el mejor promedio fue de: ' +
            this.listaAlumnos[idArreglo].getNombre() + ' ' +
            this.listaAlumnos[idArreglo].getApellido()

        );
        return this.listaAlumnos[idArreglo];
    }

    public promedioPorGrupo(): number{

        let suma = 0;

        for (let index = 0; index < this.listaAlumnos.length; index++) {
            
            suma += this.listaAlumnos[index].promedioGeneral();
            
        }

        // console.log(suma / this.listaAlumnos.length);
        return suma / this.listaAlumnos.length;
    }

    





}