"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Materia = void 0;
class Materia {
    /**
     *
     */
    constructor(id, nombre, calificacion, grado) {
        this.id = id;
        this.nombre = nombre;
        this.calificacion = calificacion;
        this.grado = grado;
    }
    getId() {
        return this.id;
    }
    setId(id) {
        this.id = id;
    }
    getNombre() {
        return this.nombre;
    }
    setNombre(nombre) {
        this.nombre = nombre;
    }
    getCalificacion() {
        return this.calificacion;
    }
    setCalificacion(value) {
        this.calificacion = value;
    }
    getGrado() {
        return this.grado;
    }
    setGrado(value) {
        this.grado = value;
    }
}
exports.Materia = Materia;
//# sourceMappingURL=materia.js.map