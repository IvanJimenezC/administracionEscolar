"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Alumno = void 0;
class Alumno {
    constructor(matricula, nombre, apellido, fechaNacimiento) {
        this.materias = [];
        this.matricula = matricula;
        this.nombre = nombre;
        this.apellido = apellido;
        this.fechaNacimiento = fechaNacimiento;
    }
    getMatricula() {
        return this.matricula;
    }
    setMatricula(value) {
        this.matricula = value;
    }
    getNombre() {
        return this.nombre;
    }
    setNombre(nombre) {
        this.nombre = nombre;
    }
    getApellido() {
        return this.apellido;
    }
    setApellido(value) {
        this.apellido = value;
    }
    getFechaNacimiento() {
        return this.fechaNacimiento;
    }
    setFechaNacimiento(value) {
        this.fechaNacimiento = value;
    }
    getMaterias() {
        return this.materias;
    }
    setMaterias(value) {
        this.materias = value;
    }
    agregarMaterias(materia) {
        if (this.materias.push(materia)) {
            console.log('Materia registrada');
            return true;
        }
        else {
            console.log('Materia no registrada');
            return false;
        }
    }
    listarMaterias() {
        for (var i = 0; i < this.materias.length; i++) {
            console.log(this.materias[i]);
        }
        return this.materias;
    }
    calcularPromedio(grado) {
        var acumulador = 0.0;
        var numeroMaterias = 0;
        var promedio;
        for (var i = 0; i < this.materias.length; i++) {
            if (this.materias[i].getGrado() === grado) {
                acumulador += this.materias[i].getCalificacion();
                numeroMaterias++;
            }
        }
        promedio = acumulador / numeroMaterias;
        console.log('El promedio del alumno es: ' + promedio);
        return promedio;
    }
    promedioGeneral() {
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
exports.Alumno = Alumno;
//# sourceMappingURL=alumno.js.map