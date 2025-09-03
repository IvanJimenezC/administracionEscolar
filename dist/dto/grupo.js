"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Grupo = void 0;
class Grupo {
    /**
     *
     */
    constructor(claveGrupo, horasTotales, grado, grupo) {
        this.listaAlumnos = [];
        this.claveGrupo = claveGrupo;
        this.horasTotales = horasTotales;
        this.grado = grado;
        this.grupo = grupo;
    }
    getGrado() {
        return this.grado;
    }
    setGrado(grado) {
        this.grado = grado;
    }
    getGrupo() {
        return this.grupo;
    }
    setGrupo(grupo) {
        this.grupo = grupo;
    }
    getClaveGrupo() {
        return this.claveGrupo;
    }
    setClaveGrupo(value) {
        this.claveGrupo = value;
    }
    getHorasTotales() {
        return this.horasTotales;
    }
    setHorasTotales(value) {
        this.horasTotales = value;
    }
    inscribirAlumnos(nuevoAlumno) {
        if (this.listaAlumnos.push(nuevoAlumno)) {
            console.log('El Alumno ha sido inscrito');
            return true;
        }
        else {
            console.log('Error en la inscripcion');
            return false;
        }
    }
    mostrarAlumnos() {
        console.log('Grupo: ' + this.getClaveGrupo());
        for (let index = 0; index < this.listaAlumnos.length; index++) {
            // console.log(this.listaAlumnos[index]);
        }
        return this.listaAlumnos;
    }
    buscarAlumno(matricula) {
        for (let i = 0; i < this.listaAlumnos.length; i++) {
            if (this.listaAlumnos[i].getMatricula() === matricula) {
                console.log(this.listaAlumnos[i]);
                return this.listaAlumnos[i];
            }
        }
        console.log('Alumno no encontrado...');
        return undefined;
    }
    buscarPos(matricula) {
        for (let i = 0; i < this.listaAlumnos.length; i++) {
            if (this.listaAlumnos[i].getMatricula() === matricula) {
                console.log(i);
                return i;
            }
        }
        return -1;
    }
    actualizarAlumno(id, alumnoActualizado) {
        var posicionAlumno = this.buscarPos(id);
        if (posicionAlumno == -1) {
            console.log('No existe Alumno');
            return false;
        }
        else {
            this.listaAlumnos.splice(posicionAlumno, 1, alumnoActualizado);
            console.log('Los datos actualizados del alumno son: \n' +
                alumnoActualizado.getMatricula() + ' \n' +
                alumnoActualizado.getNombre() + ' ' +
                alumnoActualizado.getApellido() + ' \n' +
                alumnoActualizado.getFechaNacimiento());
            return true;
        }
    }
    bajaAlumno(id) {
        var posicionAlumno = this.buscarPos(id);
        if (posicionAlumno == -1) {
            console.log('No existe Alumno');
            return false;
        }
        else {
            console.log('El alumno: ' +
                this.listaAlumnos[posicionAlumno].getNombre() + ' ' +
                this.listaAlumnos[posicionAlumno].getApellido() + ' ha sido dado de baja');
            this.listaAlumnos.splice(posicionAlumno, 1);
            return true;
        }
    }
    mejorPromedioGeneral() {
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
    mejorPromedioPorGrado(grado) {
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
            this.listaAlumnos[idArreglo].getApellido());
        return this.listaAlumnos[idArreglo];
    }
    promedioPorGrupo() {
        let suma = 0;
        for (let index = 0; index < this.listaAlumnos.length; index++) {
            suma += this.listaAlumnos[index].promedioGeneral();
        }
        // console.log(suma / this.listaAlumnos.length);
        return suma / this.listaAlumnos.length;
    }
}
exports.Grupo = Grupo;
//# sourceMappingURL=grupo.js.map